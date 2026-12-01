import type { Inventaire } from '../../domain/inventaire';

/**
 * Lecture des inventaires proposés par « Recalcul des stocks » : opérations d'OPERATIONS_ENTETES dont
 * IDTYPE_OPERATION = nOperation_Inventaire, triées par IDOPERATIONS_ENTETES (Charge_Combo_Sur_Table,
 * docs/origine/fen_recalcul_stocks.md l. 20). OPERATIONS_ENTETES appartient à operations-de-cave (DEC-32) : lecture
 * admise sur données reprises (DEC-04), à rebrancher sur sa surface public/ quand elle existera.
 */
export abstract class InventairesPort {
  abstract lister(): Promise<Inventaire[]>;
  abstract trouver(idOperationsEntetes: number): Promise<Inventaire | undefined>;
}
