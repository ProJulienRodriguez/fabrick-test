import { token } from '../../../shared/di';
import type { ApporttypeProduitZonevitiTypevin, DemandeComposition, LigneComposition, ProduitPropose } from '../model/apporttype-produit-zoneviti-typevin';

/** Port d'accès aux lignes de APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface ApporttypeProduitZonevitiTypevinGateway {
  list(): Promise<ApporttypeProduitZonevitiTypevin[]>;
  create(input: Record<string, unknown>): Promise<ApporttypeProduitZonevitiTypevin>;
  update(id: string, input: Record<string, unknown>): Promise<ApporttypeProduitZonevitiTypevin>;
  remove(id: string): Promise<void>;
  /** Composition d'un type d'apport, dans l'ordre de la clé ; vide pour un identifiant ≤ 0 (CONTRAT-LOT.md). */
  composition(idApportType: number): Promise<LigneComposition[]>;
  /** Produits proposés pour une ligne de composition, triés par libellé (CONTRAT-LOT.md). */
  produitsProposes(): Promise<ProduitPropose[]>;
  /**
   * Enregistre la grille entière de la composition (CONTRAT-LOT.md) ; `confirme` répond Oui à la question
   * « produit non vin » renvoyée par le serveur (409). Rend la composition enregistrée.
   */
  enregistrerComposition(demande: DemandeComposition, confirme?: boolean): Promise<LigneComposition[]>;
}

export const apporttypeProduitZonevitiTypevinGateway = token<ApporttypeProduitZonevitiTypevinGateway>("apporttype-produit-zoneviti-typevin");
