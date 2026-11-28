import { token } from '../../../shared/di';
import type { Sv8ZoneViticoleProduit } from '../model/sv8-zone-viticole-produit';

/** Port d'accès aux lignes de SV8_ZONE_VITICOLE_PRODUIT : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface Sv8ZoneViticoleProduitGateway {
  list(): Promise<Sv8ZoneViticoleProduit[]>;
  create(input: Record<string, unknown>): Promise<Sv8ZoneViticoleProduit>;
  update(id: string, input: Record<string, unknown>): Promise<Sv8ZoneViticoleProduit>;
  remove(id: string): Promise<void>;
}

export const sv8ZoneViticoleProduitGateway = token<Sv8ZoneViticoleProduitGateway>("sv8-zone-viticole-produit");
