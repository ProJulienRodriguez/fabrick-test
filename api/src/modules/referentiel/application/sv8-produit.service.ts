import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { Sv8Produit } from '../domain/sv8-produit';
import { Sv8ProduitRepository } from './ports/sv8-produit.repository';

/**
 * Cas d'usage de la ressource SV8_PRODUIT. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class Sv8ProduitService {
  constructor(private readonly repository: Sv8ProduitRepository) {}

  list(): Promise<Sv8Produit[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<Sv8Produit> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `SV8_PRODUIT ${id} introuvable`);
    return row;
  }

  create(input: Partial<Sv8Produit>): Promise<Sv8Produit> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<Sv8Produit>): Promise<Sv8Produit> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `SV8_PRODUIT ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `SV8_PRODUIT ${id} introuvable`);
  }
}
