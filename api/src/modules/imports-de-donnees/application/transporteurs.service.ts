import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { Transporteurs } from '../domain/transporteurs';
import { TransporteursRepository } from './ports/transporteurs.repository';

/**
 * Cas d'usage de la ressource TRANSPORTEURS. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class TransporteursService {
  constructor(private readonly repository: TransporteursRepository) {}

  list(): Promise<Transporteurs[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<Transporteurs> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `TRANSPORTEURS ${id} introuvable`);
    return row;
  }

  create(input: Partial<Transporteurs>): Promise<Transporteurs> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<Transporteurs>): Promise<Transporteurs> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `TRANSPORTEURS ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `TRANSPORTEURS ${id} introuvable`);
  }
}
