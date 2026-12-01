/**
 * Inventaire proposé par « Recalcul des stocks » (Recalcul des stocks, combo Inventaire de départ) : une opération
 * d'OPERATIONS_ENTETES de type inventaire. Valeur mémorisée : IDOPERATIONS_ENTETES ; valeur affichée :
 * LIBELLE_OPERATION (arguments de combos.Charge_Combo_Sur_Table, docs/origine/fen_recalcul_stocks.md l. 20 ; déduction
 * d'après l'ordre des arguments, code de Charge_Combo_Sur_Table non lu).
 */
export interface Inventaire {
  IDOPERATIONS_ENTETES: number;
  LIBELLE_OPERATION: string | null;
}
