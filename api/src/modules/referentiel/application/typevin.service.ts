import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { Typevin } from '../domain/typevin';
import { TypevinRepository } from './ports/typevin.repository';

/**
 * Cas d'usage de la ressource TYPEVIN. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class TypevinService {
  constructor(private readonly repository: TypevinRepository) {}

  list(): Promise<Typevin[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<Typevin> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `TYPEVIN ${id} introuvable`);
    return row;
  }

  create(input: Partial<Typevin>): Promise<Typevin> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<Typevin>): Promise<Typevin> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `TYPEVIN ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `TYPEVIN ${id} introuvable`);
  }
}
