import { token } from '../../../shared/di';
import type { ApporttypeProduitZonevitiTypevin } from '../model/apporttype-produit-zoneviti-typevin';

/** Port d'accès aux lignes de APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface ApporttypeProduitZonevitiTypevinGateway {
  list(): Promise<ApporttypeProduitZonevitiTypevin[]>;
  create(input: Record<string, unknown>): Promise<ApporttypeProduitZonevitiTypevin>;
  update(id: string, input: Record<string, unknown>): Promise<ApporttypeProduitZonevitiTypevin>;
  remove(id: string): Promise<void>;
}

export const apporttypeProduitZonevitiTypevinGateway = token<ApporttypeProduitZonevitiTypevinGateway>("apporttype-produit-zoneviti-typevin");
