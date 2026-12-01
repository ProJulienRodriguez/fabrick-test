import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import { TransactionPort } from '../../../core/persistence/unite-de-travail';
import { verifierFamilleEtClefLues, verifierParametreLuDefini } from '../../../core/socle/parametre-lit';
import { ParametresPort } from '../../../core/socle/ports-du-socle';
import type { AlcoolObtenu } from '../domain/alcool-obtenu';
import { controlerApurementSv8, type ElementFeu, type EtatApurementSv8 } from '../domain/rules/controles-apurement-sv8';
import {
  type AlcoolObtenuSaisi,
  ligneAlcoolObtenuAEnregistrer,
  verifierAlcoolObtenuModifie,
  verifierRepartitionObtenuModifiee,
} from '../domain/rules/enregistrement-apurement-sv8';
import { AlcoolObtenuRepository } from './ports/alcool-obtenu.repository';
import { CampagneEnCoursPort } from './ports/campagne-en-cours.port';

/** Famille et clés des bornes de la zone cible (Initialiser_Ecran, docs/origine/fen_apurementsv8.md l. 705-706). */
export const FAMILLE_APUREMENT_SV8 = 'Apports[ApurementSV8]';
export const CLEF_PRCT_MIN = 'CtrlPrctMinALCP';
export const CLEF_PRCT_MAX = 'CtrlPrctMaxALCP';

/** Message de la cible (absent de l'origine) : écritures dans APPORTS et APPORT_TRANSFERT non décrites dans l'espace. */
export const MESSAGE_AFFECTATION_NON_DISPONIBLE = "L'enregistrement de la répartition de l'alcool obtenu n'est pas encore disponible.";

/** État de l'écran envoyé pour le calcul des feux ; bornes absentes : lues dans les paramètres. */
export type DemandeControleApurement = Omit<EtatApurementSv8, 'prctMin' | 'prctMax'> & { prctMin?: number; prctMax?: number };

/** Message de la cible (absent de l'origine) : aucune société, donc aucune campagne en cours. */
export const MESSAGE_CAMPAGNE_INCONNUE = "La campagne en cours n'est pas connue.";

export interface DemandeEnregistrementAlcoolObtenu {
  lignes: Array<AlcoolObtenuSaisi & { modifie: boolean }>;
}

export interface DemandeEnregistrementAffectation {
  lignes: Array<{ IDSITES_DISTILLERIES: number; TypeMLV: string; repartitionEffectuee: boolean }>;
}

/**
 * Cas d'usage de la ressource ALCOOL_OBTENU (écran Apurement SV8). Règles d'origine traduites :
 * - [DEC-R6] à [DEC-R35] (controles_champs) : domain/rules/controles-apurement-sv8.ts, opération controlerApurementSv8 ;
 * - [DEC-R44] (Enreg_AffectationObtenu) : domain/rules/enregistrement-apurement-sv8.ts, opération enregistrerAffectationObtenu ;
 * - [COM-R3] [COM-R4] [COM-R5] [COM-R7] (Parametre_Lit des bornes CtrlPrctMinALCP / CtrlPrctMaxALCP) : contrôles du socle
 *   (core/socle/parametre-lit.ts) appelés avant la lecture par le port « paramètres ».
 * Les créations et modifications génériques n'ont aucune règle à l'origine : l'écran enregistre par les opérations dédiées.
 */
@Injectable()
export class AlcoolObtenuService {
  constructor(
    private readonly repository: AlcoolObtenuRepository,
    private readonly parametres: ParametresPort,
    private readonly transaction: TransactionPort,
    private readonly campagneEnCours: CampagneEnCoursPort,
  ) {}

  list(): Promise<AlcoolObtenu[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<AlcoolObtenu> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `ALCOOL_OBTENU ${id} introuvable`);
    return row;
  }

  create(input: Partial<AlcoolObtenu>): Promise<AlcoolObtenu> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<AlcoolObtenu>): Promise<AlcoolObtenu> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `ALCOOL_OBTENU ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `ALCOOL_OBTENU ${id} introuvable`);
  }

  /**
   * Composant_Parametres.Parametre_Lit(famille, clé) : [COM-R3] [COM-R4] longueurs, [COM-R5] / [COM-R7] paramètre défini
   * (Est_Parametre_Valide), puis valeur convertie en entier (nPrctMinALCP / nPrctMaxALCP sont des entiers ; Val("") = 0).
   */
  private async lirePourcentage(clef: string, login?: string): Promise<number> {
    verifierFamilleEtClefLues(FAMILLE_APUREMENT_SV8, clef);
    verifierParametreLuDefini(FAMILLE_APUREMENT_SV8, clef, await this.parametres.estDefini(FAMILLE_APUREMENT_SV8, clef));
    const valeur = Number(String((await this.parametres.lire(FAMILLE_APUREMENT_SV8, clef, login)) ?? '').replace(',', '.'));
    return Number.isFinite(valeur) ? Math.trunc(valeur) : 0;
  }

  /** Feux de l'apurement SV8 (controles_champs) : lecture calculée, rien n'est enregistré. */
  async controlerApurementSv8(demande: DemandeControleApurement, login?: string): Promise<ElementFeu[]> {
    const prctMin = demande.prctMin ?? (await this.lirePourcentage(CLEF_PRCT_MIN, login));
    const prctMax = demande.prctMax ?? (await this.lirePourcentage(CLEF_PRCT_MAX, login));
    return controlerApurementSv8({ ...demande, prctMin: Math.trunc(prctMin), prctMax: Math.trunc(prctMax) });
  }

  /**
   * Enreg_AlcoolObtenu → clApurementSV8.Enregistre_VOLAlcoolObtenu : refus si aucune ligne n'est modifiée, puis chaque
   * ligne site × M/L/V est enregistrée dans ALCOOL_OBTENU pour la campagne en cours (Variables.nCampagneEnCours, port
   * « campagne en cours »), dans une seule transaction.
   */
  async enregistrerAlcoolObtenu(demande: DemandeEnregistrementAlcoolObtenu): Promise<AlcoolObtenu[]> {
    verifierAlcoolObtenuModifie(demande.lignes.filter((l) => l.modifie).length);
    const campagne = await this.campagneEnCours.lire();
    if (campagne === undefined) throw new BusinessError('not_implemented', MESSAGE_CAMPAGNE_INCONNUE);
    return this.transaction.executer(async () => {
      const enregistrees: AlcoolObtenu[] = [];
      for (const ligne of demande.lignes) {
        const { id, valeurs } = ligneAlcoolObtenuAEnregistrer(await this.repository.findAll(), campagne, ligne);
        const enregistree = id === undefined ? await this.repository.create(valeurs) : await this.repository.update(id, valeurs);
        if (enregistree) enregistrees.push(enregistree);
      }
      return enregistrees;
    });
  }

  /**
   * Enreg_AffectationObtenu : [DEC-R44] refus si aucune répartition n'a été effectuée. À reprendre : l'enregistrement
   * lui-même (monApport:EnregistrerObtenu, monTransfert:EnregistrerObtenu, puis SET_AlcoolObtenuDoitEtreAffecte) écrit
   * l'obtenu dans APPORTS et les transferts ; le code de EnregistrerObtenu n'est pas dans l'espace : refus 501 plutôt
   * qu'un enregistrement partiel.
   */
  async enregistrerAffectationObtenu(demande: DemandeEnregistrementAffectation): Promise<never> {
    verifierRepartitionObtenuModifiee(demande.lignes.filter((l) => l.repartitionEffectuee).length);
    throw new BusinessError('not_implemented', MESSAGE_AFFECTATION_NON_DISPONIBLE);
  }
}
