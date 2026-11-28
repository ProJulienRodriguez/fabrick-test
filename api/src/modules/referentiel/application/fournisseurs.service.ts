import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { Fournisseurs } from '../domain/fournisseurs';
import { FournisseursRepository } from './ports/fournisseurs.repository';

/**
 * Cas d'usage de la ressource FOURNISSEURS. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class FournisseursService {
  constructor(private readonly repository: FournisseursRepository) {}

  list(): Promise<Fournisseurs[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<Fournisseurs> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `FOURNISSEURS ${id} introuvable`);
    return row;
  }

  create(input: Partial<Fournisseurs>): Promise<Fournisseurs> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<Fournisseurs>): Promise<Fournisseurs> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `FOURNISSEURS ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `FOURNISSEURS ${id} introuvable`);
  }
}
