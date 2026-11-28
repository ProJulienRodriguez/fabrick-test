import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { ModeleImportapportDetail } from '../domain/modele-importapport-detail';
import { ModeleImportapportDetailRepository } from './ports/modele-importapport-detail.repository';

/**
 * Cas d'usage de la ressource MODELE_IMPORTAPPORT_DETAIL. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class ModeleImportapportDetailService {
  constructor(private readonly repository: ModeleImportapportDetailRepository) {}

  list(): Promise<ModeleImportapportDetail[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<ModeleImportapportDetail> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `MODELE_IMPORTAPPORT_DETAIL ${id} introuvable`);
    return row;
  }

  create(input: Partial<ModeleImportapportDetail>): Promise<ModeleImportapportDetail> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<ModeleImportapportDetail>): Promise<ModeleImportapportDetail> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `MODELE_IMPORTAPPORT_DETAIL ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `MODELE_IMPORTAPPORT_DETAIL ${id} introuvable`);
  }
}
