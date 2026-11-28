import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { ExportsComptables } from '../domain/exports-comptables';
import { ExportsComptablesRepository } from './ports/exports-comptables.repository';

/**
 * Cas d'usage de la ressource EXPORTS_COMPTABLES. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class ExportsComptablesService {
  constructor(private readonly repository: ExportsComptablesRepository) {}

  list(): Promise<ExportsComptables[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<ExportsComptables> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `EXPORTS_COMPTABLES ${id} introuvable`);
    return row;
  }

  create(input: Partial<ExportsComptables>): Promise<ExportsComptables> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<ExportsComptables>): Promise<ExportsComptables> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `EXPORTS_COMPTABLES ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `EXPORTS_COMPTABLES ${id} introuvable`);
  }
}
