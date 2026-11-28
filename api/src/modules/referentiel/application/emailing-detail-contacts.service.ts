import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { EmailingDetailContacts } from '../domain/emailing-detail-contacts';
import { EmailingDetailContactsRepository } from './ports/emailing-detail-contacts.repository';

/**
 * Cas d'usage de la ressource EMAILING_DETAIL_CONTACTS. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class EmailingDetailContactsService {
  constructor(private readonly repository: EmailingDetailContactsRepository) {}

  list(): Promise<EmailingDetailContacts[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<EmailingDetailContacts> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `EMAILING_DETAIL_CONTACTS ${id} introuvable`);
    return row;
  }

  create(input: Partial<EmailingDetailContacts>): Promise<EmailingDetailContacts> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<EmailingDetailContacts>): Promise<EmailingDetailContacts> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `EMAILING_DETAIL_CONTACTS ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `EMAILING_DETAIL_CONTACTS ${id} introuvable`);
  }
}
