import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { Produits } from '../domain/produits';
import { ProduitsRepository } from './ports/produits.repository';

/**
 * Cas d'usage de la ressource PRODUITS. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class ProduitsService {
  constructor(private readonly repository: ProduitsRepository) {}

  list(): Promise<Produits[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<Produits> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `PRODUITS ${id} introuvable`);
    return row;
  }

  create(input: Partial<Produits>): Promise<Produits> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<Produits>): Promise<Produits> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `PRODUITS ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `PRODUITS ${id} introuvable`);
  }
}
