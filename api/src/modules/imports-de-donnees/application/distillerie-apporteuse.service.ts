import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { DistillerieApporteuse } from '../domain/distillerie-apporteuse';
import { DistillerieApporteuseRepository } from './ports/distillerie-apporteuse.repository';

/**
 * Cas d'usage de la ressource DISTILLERIE_APPORTEUSE. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class DistillerieApporteuseService {
  constructor(private readonly repository: DistillerieApporteuseRepository) {}

  list(): Promise<DistillerieApporteuse[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<DistillerieApporteuse> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `DISTILLERIE_APPORTEUSE ${id} introuvable`);
    return row;
  }

  create(input: Partial<DistillerieApporteuse>): Promise<DistillerieApporteuse> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<DistillerieApporteuse>): Promise<DistillerieApporteuse> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `DISTILLERIE_APPORTEUSE ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `DISTILLERIE_APPORTEUSE ${id} introuvable`);
  }
}
