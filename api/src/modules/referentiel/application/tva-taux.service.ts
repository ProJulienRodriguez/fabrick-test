import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { TvaTaux } from '../domain/tva-taux';
import { TvaTauxRepository } from './ports/tva-taux.repository';

/**
 * Cas d'usage de la ressource TVA_TAUX. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class TvaTauxService {
  constructor(private readonly repository: TvaTauxRepository) {}

  list(): Promise<TvaTaux[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<TvaTaux> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `TVA_TAUX ${id} introuvable`);
    return row;
  }

  create(input: Partial<TvaTaux>): Promise<TvaTaux> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<TvaTaux>): Promise<TvaTaux> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `TVA_TAUX ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `TVA_TAUX ${id} introuvable`);
  }
}
