import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { OperationsLignes } from '../domain/operations-lignes';
import { OperationsLignesRepository } from './ports/operations-lignes.repository';

/**
 * Cas d'usage de la ressource OPERATIONS_LIGNES. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 *
 * Règles d'origine relevées sur les écrans : les lignes s'écrivent et se suppriment avec leur en-tête, par
 * ValiderOperationService et SupprimerOperationService (voir operations-entetes.service.ts). « Appliquer les
 * correctifs » (Ecran Principal) : hors périmètre (DECISIONS.md, DEC-25, DEC-14). Contrôles de l'écran Edition de
 * la DRM : module declarations-reglementaires.
 */
@Injectable()
export class OperationsLignesService {
  constructor(private readonly repository: OperationsLignesRepository) {}

  list(): Promise<OperationsLignes[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<OperationsLignes> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `OPERATIONS_LIGNES ${id} introuvable`);
    return row;
  }

  create(input: Partial<OperationsLignes>): Promise<OperationsLignes> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<OperationsLignes>): Promise<OperationsLignes> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `OPERATIONS_LIGNES ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `OPERATIONS_LIGNES ${id} introuvable`);
  }
}
