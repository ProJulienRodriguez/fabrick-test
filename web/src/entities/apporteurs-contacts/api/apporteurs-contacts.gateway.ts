import { token } from '../../../shared/di';
import type { ApporteursContacts } from '../model/apporteurs-contacts';

/** Port d'accès aux lignes de APPORTEURS_CONTACTS : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface ApporteursContactsGateway {
  list(): Promise<ApporteursContacts[]>;
  create(input: Record<string, unknown>): Promise<ApporteursContacts>;
  update(id: string, input: Record<string, unknown>): Promise<ApporteursContacts>;
  remove(id: string): Promise<void>;
}

export const apporteursContactsGateway = token<ApporteursContactsGateway>("apporteurs-contacts");
