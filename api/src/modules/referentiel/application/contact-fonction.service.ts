import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { ContactFonction } from '../domain/contact-fonction';
import { ContactFonctionRepository } from './ports/contact-fonction.repository';

/**
 * Cas d'usage de la ressource CONTACT_FONCTION. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class ContactFonctionService {
  constructor(private readonly repository: ContactFonctionRepository) {}

  list(): Promise<ContactFonction[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<ContactFonction> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `CONTACT_FONCTION ${id} introuvable`);
    return row;
  }

  create(input: Partial<ContactFonction>): Promise<ContactFonction> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<ContactFonction>): Promise<ContactFonction> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `CONTACT_FONCTION ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `CONTACT_FONCTION ${id} introuvable`);
  }
}
