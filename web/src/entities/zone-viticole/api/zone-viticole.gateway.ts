import { token } from '../../../shared/di';
import type { ZoneViticole } from '../model/zone-viticole';

/** Port d'accès aux lignes de ZONE_VITICOLE : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface ZoneViticoleGateway {
  list(): Promise<ZoneViticole[]>;
  create(input: Record<string, unknown>): Promise<ZoneViticole>;
  update(id: string, input: Record<string, unknown>): Promise<ZoneViticole>;
  remove(id: string): Promise<void>;
}

export const zoneViticoleGateway = token<ZoneViticoleGateway>("zone-viticole");
