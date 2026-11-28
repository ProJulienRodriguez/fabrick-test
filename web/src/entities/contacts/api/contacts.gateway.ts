import { token } from '../../../shared/di';
import type { Contacts } from '../model/contacts';

/** Port d'accès aux lignes de CONTACTS : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface ContactsGateway {
  list(): Promise<Contacts[]>;
  create(input: Record<string, unknown>): Promise<Contacts>;
  update(id: string, input: Record<string, unknown>): Promise<Contacts>;
  remove(id: string): Promise<void>;
}

export const contactsGateway = token<ContactsGateway>("contacts");
