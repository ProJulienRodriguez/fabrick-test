import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { Contrat } from '../domain/contrat';
import { ContratRepository } from './ports/contrat.repository';

/**
 * Cas d'usage de la ressource CONTRAT. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class ContratService {
  constructor(private readonly repository: ContratRepository) {}

  list(): Promise<Contrat[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<Contrat> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `CONTRAT ${id} introuvable`);
    return row;
  }

  create(input: Partial<Contrat>): Promise<Contrat> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<Contrat>): Promise<Contrat> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `CONTRAT ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `CONTRAT ${id} introuvable`);
  }
}
