import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { Compteurs } from '../domain/compteurs';
import { CompteursRepository } from './ports/compteurs.repository';

/**
 * Cas d'usage de la ressource COMPTEURS. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class CompteursService {
  constructor(private readonly repository: CompteursRepository) {}

  list(): Promise<Compteurs[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<Compteurs> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `COMPTEURS ${id} introuvable`);
    return row;
  }

  create(input: Partial<Compteurs>): Promise<Compteurs> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<Compteurs>): Promise<Compteurs> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `COMPTEURS ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `COMPTEURS ${id} introuvable`);
  }
}
