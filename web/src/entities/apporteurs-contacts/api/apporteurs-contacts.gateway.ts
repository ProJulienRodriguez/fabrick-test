import { token } from '../../../shared/di';
import type { ApporteursContacts } from '../model/apporteurs-contacts';

/** Port d'accès aux lignes de APPORTEURS_CONTACTS : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface ApporteursContactsGateway {
  list(): Promise<ApporteursContacts[]>;
  create(input: Record<string, unknown>): Promise<ApporteursContacts>;
  update(id: string, input: Record<string, unknown>): Promise<ApporteursContacts>;
  remove(id: string): Promise<void>;
  /** Liaisons d'un apporteur (onglet Contacts de la fiche apporteur). */
  deLApporteur(idApporteur: number): Promise<ApporteursContacts[]>;
  /** Associe les contacts choisis à l'apporteur ; un contact déjà associé n'est pas ajouté une seconde fois. */
  associer(idApporteur: number, idContacts: number[]): Promise<ApporteursContacts[]>;
  /** Dissocie le contact [APP2-R39], la question « Dissocier ce contact de l'apporteur ? » ayant reçu Oui. */
  supprimer(id: string): Promise<void>;
}

export const apporteursContactsGateway = token<ApporteursContactsGateway>("apporteurs-contacts");
