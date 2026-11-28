import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { NomenclatureCee } from '../domain/nomenclature-cee';
import { NomenclatureCeeRepository } from './ports/nomenclature-cee.repository';

/**
 * Cas d'usage de la ressource NOMENCLATURE_CEE. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class NomenclatureCeeService {
  constructor(private readonly repository: NomenclatureCeeRepository) {}

  list(): Promise<NomenclatureCee[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<NomenclatureCee> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `NOMENCLATURE_CEE ${id} introuvable`);
    return row;
  }

  create(input: Partial<NomenclatureCee>): Promise<NomenclatureCee> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<NomenclatureCee>): Promise<NomenclatureCee> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `NOMENCLATURE_CEE ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `NOMENCLATURE_CEE ${id} introuvable`);
  }
}
