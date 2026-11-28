import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { ProduitsDouanes } from '../domain/produits-douanes';
import { ProduitsDouanesRepository } from './ports/produits-douanes.repository';

/**
 * Cas d'usage de la ressource PRODUITS_DOUANES. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class ProduitsDouanesService {
  constructor(private readonly repository: ProduitsDouanesRepository) {}

  list(): Promise<ProduitsDouanes[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<ProduitsDouanes> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `PRODUITS_DOUANES ${id} introuvable`);
    return row;
  }

  create(input: Partial<ProduitsDouanes>): Promise<ProduitsDouanes> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<ProduitsDouanes>): Promise<ProduitsDouanes> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `PRODUITS_DOUANES ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `PRODUITS_DOUANES ${id} introuvable`);
  }
}
