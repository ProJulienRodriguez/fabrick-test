import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { FamillesProduits } from '../domain/familles-produits';
import { FamillesProduitsRepository } from './ports/familles-produits.repository';

/**
 * Cas d'usage de la ressource FAMILLES_PRODUITS. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class FamillesProduitsService {
  constructor(private readonly repository: FamillesProduitsRepository) {}

  list(): Promise<FamillesProduits[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<FamillesProduits> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `FAMILLES_PRODUITS ${id} introuvable`);
    return row;
  }

  create(input: Partial<FamillesProduits>): Promise<FamillesProduits> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<FamillesProduits>): Promise<FamillesProduits> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `FAMILLES_PRODUITS ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `FAMILLES_PRODUITS ${id} introuvable`);
  }
}
