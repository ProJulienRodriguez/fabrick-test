import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { PrefacturesLignes } from '../domain/prefactures-lignes';
import { PrefacturesLignesRepository } from './ports/prefactures-lignes.repository';

/**
 * Cas d'usage de la ressource PREFACTURES_LIGNES. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class PrefacturesLignesService {
  constructor(private readonly repository: PrefacturesLignesRepository) {}

  list(): Promise<PrefacturesLignes[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<PrefacturesLignes> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `PREFACTURES_LIGNES ${id} introuvable`);
    return row;
  }

  create(input: Partial<PrefacturesLignes>): Promise<PrefacturesLignes> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<PrefacturesLignes>): Promise<PrefacturesLignes> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `PREFACTURES_LIGNES ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `PREFACTURES_LIGNES ${id} introuvable`);
  }
}
