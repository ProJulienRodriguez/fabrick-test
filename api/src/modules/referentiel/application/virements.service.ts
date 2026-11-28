import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { Virements } from '../domain/virements';
import { VirementsRepository } from './ports/virements.repository';

/**
 * Cas d'usage de la ressource VIREMENTS. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class VirementsService {
  constructor(private readonly repository: VirementsRepository) {}

  list(): Promise<Virements[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<Virements> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `VIREMENTS ${id} introuvable`);
    return row;
  }

  create(input: Partial<Virements>): Promise<Virements> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<Virements>): Promise<Virements> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `VIREMENTS ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `VIREMENTS ${id} introuvable`);
  }
}
