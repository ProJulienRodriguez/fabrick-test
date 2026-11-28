import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { RacineComptable } from '../domain/racine-comptable';
import { RacineComptableRepository } from './ports/racine-comptable.repository';

/**
 * Cas d'usage de la ressource RACINE_COMPTABLE. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class RacineComptableService {
  constructor(private readonly repository: RacineComptableRepository) {}

  list(): Promise<RacineComptable[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<RacineComptable> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `RACINE_COMPTABLE ${id} introuvable`);
    return row;
  }

  create(input: Partial<RacineComptable>): Promise<RacineComptable> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<RacineComptable>): Promise<RacineComptable> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `RACINE_COMPTABLE ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `RACINE_COMPTABLE ${id} introuvable`);
  }
}
