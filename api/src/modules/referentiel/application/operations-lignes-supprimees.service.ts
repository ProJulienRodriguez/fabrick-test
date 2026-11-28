import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { OperationsLignesSupprimees } from '../domain/operations-lignes-supprimees';
import { OperationsLignesSupprimeesRepository } from './ports/operations-lignes-supprimees.repository';

/**
 * Cas d'usage de la ressource OPERATIONS_LIGNES_SUPPRIMEES. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class OperationsLignesSupprimeesService {
  constructor(private readonly repository: OperationsLignesSupprimeesRepository) {}

  list(): Promise<OperationsLignesSupprimees[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<OperationsLignesSupprimees> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `OPERATIONS_LIGNES_SUPPRIMEES ${id} introuvable`);
    return row;
  }

  create(input: Partial<OperationsLignesSupprimees>): Promise<OperationsLignesSupprimees> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<OperationsLignesSupprimees>): Promise<OperationsLignesSupprimees> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `OPERATIONS_LIGNES_SUPPRIMEES ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `OPERATIONS_LIGNES_SUPPRIMEES ${id} introuvable`);
  }
}
