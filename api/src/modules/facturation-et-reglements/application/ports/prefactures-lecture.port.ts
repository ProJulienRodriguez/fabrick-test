import type { PrefactureAFacturer } from '../../domain/prefacture-a-facturer';

/** Sélection du passage en factures (CO-FA-02) : préfactures et apporteurs choisis, vides = tous. */
export interface SelectionPrefactures {
  campagne: number;
  idsPrefactures: readonly number[];
  idsApporteurs: readonly number[];
}

/**
 * Lectures des tables hors du lot utiles à la facturation (aucune écriture) : PREFACTURES_ENTETES,
 * PREFACTURES_LIGNES, PREFACTURES_TVA_DETAIL, TVA_TAUX, SOCIETE (campagne en cours), FACTURES_ENTETES.
 * Précédent : ReferentielSaisiePort du lot des dialogues communs (lecture des données reprises).
 */
export abstract class PrefacturesLecturePort {
  /** Charge_Prefacture : en-tête, nombre de lignes et éclaté TVA ; absente si la préfacture n'existe pas. */
  abstract prefacture(id: number): Promise<PrefactureAFacturer | undefined>;
  /** TVA_TAUX.TAUX des taux demandés (IDTVA_TAUX → TAUX) ; un taux inconnu est absent. */
  abstract tauxEnVigueur(ids: readonly number[]): Promise<Map<number, number>>;
  /** Variables.nCampagneEnCours (SOCIETE.CampagneEnCours de la première société) ; absente sans société. */
  abstract campagneEnCours(): Promise<number | undefined>;
  /**
   * Req_PREFACTURES_ENTETES (P_CAMPAGNE, P_EST_FACTURE = 0, P_IDPREFACTURES_ENTETES_IN, P_IDAPPORTEURS_IN) :
   * préfactures de la campagne sans facture. La requête d'origine n'est pas dans l'espace : critères déduits de ses
   * paramètres ; ordre par IDPREFACTURES_ENTETES (déduction).
   */
  abstract prefacturesNonFacturees(selection: SelectionPrefactures): Promise<PrefactureAFacturer[]>;
}
