import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { FamillesProduitsPaiement } from '../domain/familles-produits-paiement';
import { FamillesProduitsPaiementRepository } from './ports/familles-produits-paiement.repository';

/**
 * Cas d'usage de la ressource FAMILLES_PRODUITS_PAIEMENT. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class FamillesProduitsPaiementService {
  constructor(private readonly repository: FamillesProduitsPaiementRepository) {}

  list(): Promise<FamillesProduitsPaiement[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<FamillesProduitsPaiement> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `FAMILLES_PRODUITS_PAIEMENT ${id} introuvable`);
    return row;
  }

  create(input: Partial<FamillesProduitsPaiement>): Promise<FamillesProduitsPaiement> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<FamillesProduitsPaiement>): Promise<FamillesProduitsPaiement> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `FAMILLES_PRODUITS_PAIEMENT ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `FAMILLES_PRODUITS_PAIEMENT ${id} introuvable`);
  }
}
