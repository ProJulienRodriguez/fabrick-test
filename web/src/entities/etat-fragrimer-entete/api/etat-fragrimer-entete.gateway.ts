import { token } from '../../../shared/di';
import type { EtatFragrimerEntete } from '../model/etat-fragrimer-entete';

/** Port d'accès aux lignes de ETAT_FRAGRIMER_ENTETE : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface EtatFragrimerEnteteGateway {
  list(): Promise<EtatFragrimerEntete[]>;
  create(input: Record<string, unknown>): Promise<EtatFragrimerEntete>;
  update(id: string, input: Record<string, unknown>): Promise<EtatFragrimerEntete>;
  remove(id: string): Promise<void>;
}

export const etatFragrimerEnteteGateway = token<EtatFragrimerEnteteGateway>("etat-fragrimer-entete");
