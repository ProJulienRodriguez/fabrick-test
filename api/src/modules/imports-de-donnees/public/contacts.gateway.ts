import { Injectable } from '@nestjs/common';
import { ContactsService } from '../application/contacts.service';
import { ContactsRepository } from '../application/ports/contacts.repository';
import type { Contacts } from '../domain/contacts';

export type { Contacts } from '../domain/contacts';

/**
 * Surface publique de CONTACTS (propriétaire : L18), décision « Question L5 » (DECISIONS-AUTRES-LOTS.md l. 876) :
 * lecture et suppression adossées au dépôt, plus la création des contacts absents d'un jeu d'essai. Un module
 * appelant définit son port (application/ports) et un adaptateur qui appelle cette passerelle ; il l'obtient en
 * important ImportsDeDonneesModule, qui l'exporte. Les écritures rejoignent la transaction du cœur en cours.
 */
@Injectable()
export class ContactsGateway {
  constructor(
    private readonly service: ContactsService,
    private readonly depot: ContactsRepository,
  ) {}

  /** Tous les contacts. */
  lister(): Promise<Contacts[]> {
    return this.service.list();
  }

  /** Le contact ; 404 (BusinessError not_found) s'il n'existe pas. */
  lire(id: number | string): Promise<Contacts> {
    return this.service.get(String(id));
  }

  /** Supprime le contact ; 404 s'il n'existe pas ; un refus de la base (contact lié) devient une erreur de saisie. */
  supprimer(id: number | string): Promise<void> {
    return this.service.remove(String(id));
  }

  /** Crée les contacts absents (identifiant donné), sans modifier l'existant ; rend les identifiants créés. */
  async amorcer(contacts: ReadonlyArray<Partial<Contacts> & { IDCONTACTS: number }>): Promise<number[]> {
    const crees: number[] = [];
    for (const contact of contacts) {
      if ((await this.depot.findOne(String(contact.IDCONTACTS))) !== undefined) continue;
      await this.depot.create(contact);
      crees.push(contact.IDCONTACTS);
    }
    return crees;
  }
}
