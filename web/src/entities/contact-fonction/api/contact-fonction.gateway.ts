import { token } from '../../../shared/di';
import type { ContactFonction } from '../model/contact-fonction';

/** Port d'accès aux lignes de CONTACT_FONCTION : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface ContactFonctionGateway {
  list(): Promise<ContactFonction[]>;
  create(input: Record<string, unknown>): Promise<ContactFonction>;
  update(id: string, input: Record<string, unknown>): Promise<ContactFonction>;
  remove(id: string): Promise<void>;
}

export const contactFonctionGateway = token<ContactFonctionGateway>("contact-fonction");
