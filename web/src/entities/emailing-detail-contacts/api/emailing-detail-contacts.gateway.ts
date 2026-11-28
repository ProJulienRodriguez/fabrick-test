import { token } from '../../../shared/di';
import type { EmailingDetailContacts } from '../model/emailing-detail-contacts';

/** Port d'accès aux lignes de EMAILING_DETAIL_CONTACTS : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface EmailingDetailContactsGateway {
  list(): Promise<EmailingDetailContacts[]>;
  create(input: Record<string, unknown>): Promise<EmailingDetailContacts>;
  update(id: string, input: Record<string, unknown>): Promise<EmailingDetailContacts>;
  remove(id: string): Promise<void>;
}

export const emailingDetailContactsGateway = token<EmailingDetailContactsGateway>("emailing-detail-contacts");
