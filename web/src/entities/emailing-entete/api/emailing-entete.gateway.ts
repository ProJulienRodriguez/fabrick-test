import { token } from '../../../shared/di';
import type { EmailingEntete } from '../model/emailing-entete';

/** Port d'accès aux lignes de EMAILING_ENTETE : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface EmailingEnteteGateway {
  list(): Promise<EmailingEntete[]>;
  create(input: Record<string, unknown>): Promise<EmailingEntete>;
  update(id: string, input: Record<string, unknown>): Promise<EmailingEntete>;
  remove(id: string): Promise<void>;
}

export const emailingEnteteGateway = token<EmailingEnteteGateway>("emailing-entete");
