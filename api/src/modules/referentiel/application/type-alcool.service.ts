import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { TypeAlcool } from '../domain/type-alcool';
import { TypeAlcoolRepository } from './ports/type-alcool.repository';

/**
 * Cas d'usage de la ressource TYPE_ALCOOL. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class TypeAlcoolService {
  constructor(private readonly repository: TypeAlcoolRepository) {}

  list(): Promise<TypeAlcool[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<TypeAlcool> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `TYPE_ALCOOL ${id} introuvable`);
    return row;
  }

  create(input: Partial<TypeAlcool>): Promise<TypeAlcool> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<TypeAlcool>): Promise<TypeAlcool> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `TYPE_ALCOOL ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `TYPE_ALCOOL ${id} introuvable`);
  }
}
