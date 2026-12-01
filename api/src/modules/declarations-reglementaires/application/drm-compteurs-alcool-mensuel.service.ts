import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import { ParametresPort } from '../../../core/socle/ports-du-socle';
import type { DrmCompteursAlcoolMensuel } from '../domain/drm-compteurs-alcool-mensuel';
import { controlerDrm, drmDeposee, type ElementFeuDrm, verifierDrmGenerable } from '../domain/rules/controle-drm';
import { CLEF_DEPOT_DRM, FAMILLE_DEPOT_DRM } from '../domain/rules/depot-drm';
import { valeurNumerique } from '../domain/rules/mois';
import { DrmCompteursAlcoolMensuelRepository } from './ports/drm-compteurs-alcool-mensuel.repository';
import { ReferentielsLusPort } from './ports/referentiels-lus.port';

/** Mois et site de la DRM saisis sur Edition de la DRM (Cmb_Mois + SaiAnnee → AAAAMM, IDSITES_DISTILLERIES). */
export interface DemandeDrm {
  AAAAMM?: unknown;
  IDSITES_DISTILLERIES?: unknown;
}

/** Feux de l'édition de la DRM : éléments dans l'ordre de l'origine, et « Editer » actif (aucun feu rouge). */
export interface ControleDrm {
  elements: ElementFeuDrm[];
  generable: boolean;
}

/**
 * Cas d'usage de la ressource DRM_COMPTEURS_ALCOOL_MENSUEL et de l'édition de la DRM (Edition de la DRM). Les règles
 * [COM-R273] à [COM-R276] (Cl_DRM_ENTETE.Controle_DRM) sont dans domain/rules/controle-drm.ts.
 *
 * Règles d'origine (Edition de la DRM › « Actualiser (F5) » et « Editer », Controle_DRM) :
 * - [COM-R273] taille(:m_AAAAMM) <> 6 → « Année mois de DRM non saisi » (rouge) ;
 * - [COM-R274] :m_IDSITES_DISTILLERIES = 0 → « Site de distillerie non saisi » (rouge) ;
 * - [COM-R275] site saisi ET :MonSITE_DISTILLERIE.IDVITI_RECETTES_DOUANES = 0 → « Site de distillerie sans recette douane » (rouge) ;
 * - [COM-R276] :m_DRM_DEPOSEE → « D.R.M de [sMois] [gauche(:m_AAAAMM, 4)] déjà déposée » (orange, avertissement).
 * Les lignes de DRM_COMPTEURS_ALCOOL_MENSUEL ne sont écrites à l'origine que par Genere_DRM
 * (Actualise_Valeurs_Compteurs_Alcool_Mensuel), après Controle_DRM : les cas d'usage `creer` et `supprimer`
 * appliquent donc les contrôles rouges [COM-R273] à [COM-R275] ; l'orange [COM-R276] ne bloque pas. Les écritures
 * génériques d'openapi.json restent sans règle, comme dans les autres lots (protection du CRUD générique : lead back).
 */
@Injectable()
export class DrmCompteursAlcoolMensuelService {
  constructor(
    private readonly repository: DrmCompteursAlcoolMensuelRepository,
    private readonly referentiels: ReferentielsLusPort,
    private readonly parametres: ParametresPort,
  ) {}

  list(): Promise<DrmCompteursAlcoolMensuel[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<DrmCompteursAlcoolMensuel> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `DRM_COMPTEURS_ALCOOL_MENSUEL ${id} introuvable`);
    return row;
  }

  /** Écriture générique d'openapi.json (sans règle) ; l'écran passe par `creer`. */
  create(input: Partial<DrmCompteursAlcoolMensuel>): Promise<DrmCompteursAlcoolMensuel> {
    return this.repository.create(input);
  }

  /** Cas d'usage « créer » (DEC-26) : [COM-R273] [COM-R274] [COM-R275], contrôles rouges de Controle_DRM, puis écriture. */
  async creer(input: Partial<DrmCompteursAlcoolMensuel>): Promise<DrmCompteursAlcoolMensuel> {
    await this.verifierControlesBloquants(input);
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<DrmCompteursAlcoolMensuel>): Promise<DrmCompteursAlcoolMensuel> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `DRM_COMPTEURS_ALCOOL_MENSUEL ${id} introuvable`);
    return row;
  }

  /** Suppression générique d'openapi.json (sans règle) ; l'écran passe par `supprimer`. */
  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `DRM_COMPTEURS_ALCOOL_MENSUEL ${id} introuvable`);
  }

  /** Cas d'usage « supprimer » (DEC-26) : [COM-R273] [COM-R274] [COM-R275] sur la ligne lue, puis suppression. */
  async supprimer(id: string): Promise<void> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `DRM_COMPTEURS_ALCOOL_MENSUEL ${id} introuvable`);
    // [COM-R273] [COM-R274] [COM-R275] : la purge du mois (Actualise_Valeurs_Compteurs_Alcool_Mensuel) suit Controle_DRM.
    await this.verifierControlesBloquants(row);
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `DRM_COMPTEURS_ALCOOL_MENSUEL ${id} introuvable`);
  }

  /**
   * Controle_DRM ([COM-R273] à [COM-R276]) pour le mois et le site saisis : feux de l'écran, sans écriture.
   * Le dernier mois de dépôt est lu par le port « paramètres » (Dossier[Options] DRMDEPOTAAAAMM).
   */
  async controler(demande: DemandeDrm): Promise<ControleDrm> {
    const aaaamm = demande.AAAAMM === undefined || demande.AAAAMM === null ? '' : String(demande.AAAAMM);
    const dernierDepot = await this.parametres.lire(FAMILLE_DEPOT_DRM, CLEF_DEPOT_DRM);
    const elements = controlerDrm({
      aaaamm,
      idSite: demande.IDSITES_DISTILLERIES,
      idRecetteDouaneDuSite: await this.recetteDouane(demande.IDSITES_DISTILLERIES),
      drmDeposee: aaaamm.length === 6 && drmDeposee(dernierDepot, aaaamm),
    });
    return { elements, generable: !elements.some((element) => element.niveau === 2) };
  }

  private async verifierControlesBloquants(ligne: Partial<DrmCompteursAlcoolMensuel>): Promise<void> {
    verifierDrmGenerable(
      controlerDrm({
        aaaamm: ligne.AAAAMM,
        idSite: ligne.IDSITES_DISTILLERIES,
        idRecetteDouaneDuSite: await this.recetteDouane(ligne.IDSITES_DISTILLERIES),
        drmDeposee: false,
      }),
    );
  }

  private async recetteDouane(idSite: unknown): Promise<number | undefined> {
    const id = valeurNumerique(idSite);
    return id === 0 ? undefined : this.referentiels.recetteDouaneDuSite(id);
  }
}
