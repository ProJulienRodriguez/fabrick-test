import { token } from '../../../shared/di';
import type { EtatFragrimerDetail } from '../model/etat-fragrimer-detail';

/** Port d'accès aux lignes de ETAT_FRAGRIMER_DETAIL : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface EtatFragrimerDetailGateway {
  list(): Promise<EtatFragrimerDetail[]>;
  create(input: Record<string, unknown>): Promise<EtatFragrimerDetail>;
  update(id: string, input: Record<string, unknown>): Promise<EtatFragrimerDetail>;
  remove(id: string): Promise<void>;
}

export const etatFragrimerDetailGateway = token<EtatFragrimerDetailGateway>("etat-fragrimer-detail");
