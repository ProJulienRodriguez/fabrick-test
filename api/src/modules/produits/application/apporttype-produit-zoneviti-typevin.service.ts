import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { ApporttypeProduitZonevitiTypevin } from '../domain/apporttype-produit-zoneviti-typevin';
import { ApporttypeProduitZonevitiTypevinRepository } from './ports/apporttype-produit-zoneviti-typevin.repository';

/**
 * Cas d'usage de la ressource APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class ApporttypeProduitZonevitiTypevinService {
  constructor(private readonly repository: ApporttypeProduitZonevitiTypevinRepository) {}

  list(): Promise<ApporttypeProduitZonevitiTypevin[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<ApporttypeProduitZonevitiTypevin> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN ${id} introuvable`);
    return row;
  }

  create(input: Partial<ApporttypeProduitZonevitiTypevin>): Promise<ApporttypeProduitZonevitiTypevin> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<ApporttypeProduitZonevitiTypevin>): Promise<ApporttypeProduitZonevitiTypevin> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN ${id} introuvable`);
  }
}
