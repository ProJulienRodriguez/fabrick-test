/*
 * Opérations propres à la page « Recalcul des stocks » (CONTRAT-LOT.md, GET /api/recalcul_stocks/inventaires
 * et POST /api/recalcul_stocks/valider), portées par le module du lot L16.
 */

/** Un inventaire proposé comme point de départ du recalcul (valeur mémorisée : identifiant ; affichée : libellé). */
export interface InventaireRecalcul {
  IDOPERATIONS_ENTETES: number;
  LIBELLE_OPERATION: string;
}

/** Demande de validation : 1 depuis la première opération, 2 depuis un inventaire. */
export interface DemandeRecalcul {
  periode: 1 | 2;
  idInventaire?: number;
  /** Réponse « Oui » à la question de confirmation. */
  confirme: boolean;
}

/** Résultat : point de départ retenu, ou question de confirmation à poser (409 `confirmation_requise`). */
export type ResultatRecalcul =
  | { statut: 'fait'; IDOPERATIONS_ENTETES: number }
  | { statut: 'confirmation_requise'; question: string };
