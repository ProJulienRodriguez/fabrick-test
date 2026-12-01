import { Injectable } from '@nestjs/common';
import { TransactionPort } from '../../../core/persistence/unite-de-travail';
import type { ElementFeuDrm } from '../domain/rules/controle-drm';
import { verifierDrmGenerable } from '../domain/rules/controle-drm';
import {
  bornesMoisDrm,
  doitActualiserCompteurs,
  DRM_LIES_VIN_EN_ALCP,
  instantLocal,
  maxIndexCompteurs,
  type MouvementDrm,
  mouvementsDuMois,
  type OptionsDrm,
  optionsDrm,
  TYPE_OPERATION_DRM,
  type VentilationDrm,
  ventilerMoisEnCours,
  ventilerStockDebut,
} from '../domain/rules/generation-drm';
import { secondeAvant, valeurNumerique } from '../domain/rules/mois';
import { type DemandeDrm, DrmCompteursAlcoolMensuelService } from './drm-compteurs-alcool-mensuel.service';
import { ActualisationOperationsDrmPort, CompteursMensuelsDrmPort, LecturesDrmPort, StockAuDrmPort } from './ports/donnees-drm.port';

/** Saisies de Edition de la DRM transmises à « Actualiser (F5) » / « Editer ». */
export interface DemandeGenerationDrm extends DemandeDrm, Partial<Record<keyof OptionsDrm, unknown>> {
  /** IDSOUS_ENTREPOSITAIRES (0 = aucun). */
  IDSOUS_ENTREPOSITAIRES?: unknown;
  /** Ligne « Tous » du sous-entrepositaire (TOUS_SOUSENTREPOSITAIRE). */
  tousSousEntrepositaires?: boolean;
}

/** DRM calculée : feux, lignes par produit douane, présence de manquant, droits et effets de l'actualisation. */
export interface ResultatDrm extends VentilationDrm {
  elements: ElementFeuDrm[];
  compteursActualises: boolean;
  lignesOperationsActualisees: number;
}

/**
 * « Actualiser (F5) » / « Editer » : RAD_VALIDE → Cl_DRM_ENTETE.Genere_DRM, dans l'ordre de l'origine :
 * Controle_DRM ([COM-R273] à [COM-R276], refus 400 sur un feu rouge), Charge_ET_Ventile_Mois_Precedent (stock de début),
 * Charge_Mois_EnCours, Actualise_Valeurs_Operation (si la DRM n'est pas déposée) puis rechargement,
 * Actualise_Valeurs_Compteurs_Alcool_Mensuel, Ventile_Mois_EnCours. Les écritures sont jouées dans une seule transaction.
 * À reprendre : impression Etat_DRM / Etat_DRM_douence (« Editer » : port « produire un document », DEC-16, comme L8).
 */
@Injectable()
export class GenerationDrmService {
  constructor(
    private readonly drm: DrmCompteursAlcoolMensuelService,
    private readonly lectures: LecturesDrmPort,
    private readonly stockAu: StockAuDrmPort,
    private readonly actualisation: ActualisationOperationsDrmPort,
    private readonly compteurs: CompteursMensuelsDrmPort,
    private readonly transaction: TransactionPort,
  ) {}

  async generer(demande: DemandeGenerationDrm): Promise<ResultatDrm> {
    const { elements } = await this.drm.controler(demande);
    verifierDrmGenerable(elements);
    const drmDeposee = elements.some((element) => element.cle === 'VALIDATIONDEPOT_DRM');
    const aaaamm = String(demande.AAAAMM);
    const site = valeurNumerique(demande.IDSITES_DISTILLERIES);
    const sousEntrepositaire = demande.tousSousEntrepositaires === true ? undefined : valeurNumerique(demande.IDSOUS_ENTREPOSITAIRES);
    const options = optionsDrm(demande);

    return this.transaction.executer(async () => {
      // Charge_ET_Ventile_Mois_Precedent : stock au dernier jour du mois précédent 23:59:59.
      const stock = await this.stockAu.lire(bornesMoisDrm(aaaamm).veille, site, sousEntrepositaire);
      const produits = await this.lectures.produits(stock.map((s) => s.IDPRODUITS));
      const lignesDebut = ventilerStockDebut(stock, new Map(produits.map((p) => [p.IDPRODUITS, p])), options);

      // Charge_Mois_EnCours, puis Actualise_Valeurs_Operation (DRM non déposée) et rechargement du mois.
      let mouvements = await this.mouvements(aaaamm, site, sousEntrepositaire, options);
      let lignesOperationsActualisees = 0;
      if (!drmDeposee && mouvements.length > 0) {
        await this.actualisation.actualiser([...new Set(mouvements.map((m) => m.IDOPERATIONS_ENTETES))], mouvements.map((m) => m.IDOPERATIONS_LIGNES));
        lignesOperationsActualisees = mouvements.length;
        mouvements = await this.mouvements(aaaamm, site, sousEntrepositaire, options);
      }

      // Actualise_Valeurs_Compteurs_Alcool_Mensuel.
      const index = maxIndexCompteurs(await this.lectures.operationsDuSite(site), site, aaaamm);
      const compteursActualises = doitActualiserCompteurs(drmDeposee, index.length, await this.compteurs.existent(site, aaaamm));
      if (compteursActualises) await this.compteurs.remplacer(site, aaaamm, index);

      // Ventile_Mois_EnCours.
      const ventilation = ventilerMoisEnCours(lignesDebut, mouvements, options, await this.alcoolAvantInventaires(mouvements));
      return { elements, ...ventilation, compteursActualises, lignesOperationsActualisees };
    });
  }

  private async mouvements(aaaamm: string, site: number, sousEntrepositaire: number | undefined, options: OptionsDrm): Promise<MouvementDrm[]> {
    return mouvementsDuMois(await this.lectures.operationsDuSite(site), aaaamm, site, sousEntrepositaire, options.typeDrm);
  }

  /**
   * Renvoi_Stock_ALCP_PUISANCE_DEGRE_Produit_A_Date(DATE_MVT − 1 ms, produit, site, sous-entrepositaire), pour les
   * inventaires des lies et vins en alcool pur seulement ; lu par Req_Stock_AU une seconde avant l'inventaire
   * (précision des dates lues : la seconde).
   */
  private async alcoolAvantInventaires(mouvements: readonly MouvementDrm[]): Promise<Map<number, number>> {
    const resultat = new Map<number, number>();
    if (!DRM_LIES_VIN_EN_ALCP) return resultat;
    for (const m of mouvements) {
      if (m.IDTYPE_OPERATION !== TYPE_OPERATION_DRM.Inventaire) continue;
      const stock = await this.stockAu.lire(secondeAvant(instantLocal(m.DATE_MVT)), m.IDSITES_DISTILLERIES, m.IDSOUS_ENTREPOSITAIRES, m.IDPRODUITS);
      resultat.set(m.IDOPERATIONS_LIGNES, stock[0]?.QTE_ALCOOL_PUISSANCE ?? 0);
    }
    return resultat;
  }
}
