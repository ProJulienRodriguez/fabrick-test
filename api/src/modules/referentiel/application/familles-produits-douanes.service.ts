import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { FamillesProduitsDouanes } from '../domain/familles-produits-douanes';
import { FamillesProduitsDouanesRepository } from './ports/familles-produits-douanes.repository';

/**
 * Cas d'usage de la ressource FAMILLES_PRODUITS_DOUANES. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class FamillesProduitsDouanesService {
  constructor(private readonly repository: FamillesProduitsDouanesRepository) {}

  list(): Promise<FamillesProduitsDouanes[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<FamillesProduitsDouanes> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `FAMILLES_PRODUITS_DOUANES ${id} introuvable`);
    return row;
  }

  create(input: Partial<FamillesProduitsDouanes>): Promise<FamillesProduitsDouanes> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<FamillesProduitsDouanes>): Promise<FamillesProduitsDouanes> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `FAMILLES_PRODUITS_DOUANES ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `FAMILLES_PRODUITS_DOUANES ${id} introuvable`);
  }
}
