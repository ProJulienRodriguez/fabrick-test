import { token } from '../../../shared/di';
import type { EtatFragrimerApports } from '../model/etat-fragrimer-apports';

/** Port d'accès aux lignes de ETAT_FRAGRIMER_APPORTS : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface EtatFragrimerApportsGateway {
  list(): Promise<EtatFragrimerApports[]>;
  create(input: Record<string, unknown>): Promise<EtatFragrimerApports>;
  update(id: string, input: Record<string, unknown>): Promise<EtatFragrimerApports>;
  remove(id: string): Promise<void>;
}

export const etatFragrimerApportsGateway = token<EtatFragrimerApportsGateway>("etat-fragrimer-apports");
