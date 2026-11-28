import { token } from '../../../shared/di';
import type { EmailEditon } from '../model/email-editon';

/** Port d'accès aux lignes de EMAIL_EDITON : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface EmailEditonGateway {
  list(): Promise<EmailEditon[]>;
  create(input: Record<string, unknown>): Promise<EmailEditon>;
  update(id: string, input: Record<string, unknown>): Promise<EmailEditon>;
  remove(id: string): Promise<void>;
}

export const emailEditonGateway = token<EmailEditonGateway>("email-editon");
