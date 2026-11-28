import { token } from '../../../shared/di';
import type { EtatFragrimerApporteurs } from '../model/etat-fragrimer-apporteurs';

/** Port d'accès aux lignes de ETAT_FRAGRIMER_APPORTEURS : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface EtatFragrimerApporteursGateway {
  list(): Promise<EtatFragrimerApporteurs[]>;
  create(input: Record<string, unknown>): Promise<EtatFragrimerApporteurs>;
  update(id: string, input: Record<string, unknown>): Promise<EtatFragrimerApporteurs>;
  remove(id: string): Promise<void>;
}

export const etatFragrimerApporteursGateway = token<EtatFragrimerApporteursGateway>("etat-fragrimer-apporteurs");
