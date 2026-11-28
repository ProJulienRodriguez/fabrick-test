import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { OperationsEntetesSupprimees } from '../domain/operations-entetes-supprimees';
import { OperationsEntetesSupprimeesRepository } from './ports/operations-entetes-supprimees.repository';

/**
 * Cas d'usage de la ressource OPERATIONS_ENTETES_SUPPRIMEES. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class OperationsEntetesSupprimeesService {
  constructor(private readonly repository: OperationsEntetesSupprimeesRepository) {}

  list(): Promise<OperationsEntetesSupprimees[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<OperationsEntetesSupprimees> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `OPERATIONS_ENTETES_SUPPRIMEES ${id} introuvable`);
    return row;
  }

  create(input: Partial<OperationsEntetesSupprimees>): Promise<OperationsEntetesSupprimees> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<OperationsEntetesSupprimees>): Promise<OperationsEntetesSupprimees> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `OPERATIONS_ENTETES_SUPPRIMEES ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `OPERATIONS_ENTETES_SUPPRIMEES ${id} introuvable`);
  }
}
