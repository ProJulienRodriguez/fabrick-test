import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { Cuves } from '../domain/cuves';
import { CuvesRepository } from './ports/cuves.repository';

/**
 * Cas d'usage de la ressource CUVES. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class CuvesService {
  constructor(private readonly repository: CuvesRepository) {}

  list(): Promise<Cuves[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<Cuves> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `CUVES ${id} introuvable`);
    return row;
  }

  create(input: Partial<Cuves>): Promise<Cuves> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<Cuves>): Promise<Cuves> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `CUVES ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `CUVES ${id} introuvable`);
  }
}
