import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { TypesDroits } from '../domain/types-droits';
import { TypesDroitsRepository } from './ports/types-droits.repository';

/**
 * Cas d'usage de la ressource TYPES_DROITS. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class TypesDroitsService {
  constructor(private readonly repository: TypesDroitsRepository) {}

  list(): Promise<TypesDroits[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<TypesDroits> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `TYPES_DROITS ${id} introuvable`);
    return row;
  }

  create(input: Partial<TypesDroits>): Promise<TypesDroits> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<TypesDroits>): Promise<TypesDroits> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `TYPES_DROITS ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `TYPES_DROITS ${id} introuvable`);
  }
}
