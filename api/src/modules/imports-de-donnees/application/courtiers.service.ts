import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { Courtiers } from '../domain/courtiers';
import { CourtiersRepository } from './ports/courtiers.repository';

/**
 * Cas d'usage de la ressource COURTIERS. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class CourtiersService {
  constructor(private readonly repository: CourtiersRepository) {}

  list(): Promise<Courtiers[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<Courtiers> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `COURTIERS ${id} introuvable`);
    return row;
  }

  create(input: Partial<Courtiers>): Promise<Courtiers> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<Courtiers>): Promise<Courtiers> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `COURTIERS ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `COURTIERS ${id} introuvable`);
  }
}
