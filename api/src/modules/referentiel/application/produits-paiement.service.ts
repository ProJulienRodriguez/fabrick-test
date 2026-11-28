import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { ProduitsPaiement } from '../domain/produits-paiement';
import { ProduitsPaiementRepository } from './ports/produits-paiement.repository';

/**
 * Cas d'usage de la ressource PRODUITS_PAIEMENT. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class ProduitsPaiementService {
  constructor(private readonly repository: ProduitsPaiementRepository) {}

  list(): Promise<ProduitsPaiement[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<ProduitsPaiement> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `PRODUITS_PAIEMENT ${id} introuvable`);
    return row;
  }

  create(input: Partial<ProduitsPaiement>): Promise<ProduitsPaiement> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<ProduitsPaiement>): Promise<ProduitsPaiement> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `PRODUITS_PAIEMENT ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `PRODUITS_PAIEMENT ${id} introuvable`);
  }
}
