import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { BonLivraison } from '../domain/bon-livraison';
import { BonLivraisonRepository } from './ports/bon-livraison.repository';

/**
 * Cas d'usage de la ressource BON_LIVRAISON. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class BonLivraisonService {
  constructor(private readonly repository: BonLivraisonRepository) {}

  list(): Promise<BonLivraison[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<BonLivraison> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `BON_LIVRAISON ${id} introuvable`);
    return row;
  }

  create(input: Partial<BonLivraison>): Promise<BonLivraison> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<BonLivraison>): Promise<BonLivraison> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `BON_LIVRAISON ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `BON_LIVRAISON ${id} introuvable`);
  }
}
