import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { Depots } from '../domain/depots';
import { DepotsRepository } from './ports/depots.repository';

/**
 * Cas d'usage de la ressource DEPOTS. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class DepotsService {
  constructor(private readonly repository: DepotsRepository) {}

  list(): Promise<Depots[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<Depots> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `DEPOTS ${id} introuvable`);
    return row;
  }

  create(input: Partial<Depots>): Promise<Depots> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<Depots>): Promise<Depots> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `DEPOTS ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `DEPOTS ${id} introuvable`);
  }
}
