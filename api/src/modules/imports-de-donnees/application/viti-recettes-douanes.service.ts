import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { VitiRecettesDouanes } from '../domain/viti-recettes-douanes';
import { VitiRecettesDouanesRepository } from './ports/viti-recettes-douanes.repository';

/**
 * Cas d'usage de la ressource VITI_RECETTES_DOUANES. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class VitiRecettesDouanesService {
  constructor(private readonly repository: VitiRecettesDouanesRepository) {}

  list(): Promise<VitiRecettesDouanes[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<VitiRecettesDouanes> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `VITI_RECETTES_DOUANES ${id} introuvable`);
    return row;
  }

  create(input: Partial<VitiRecettesDouanes>): Promise<VitiRecettesDouanes> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<VitiRecettesDouanes>): Promise<VitiRecettesDouanes> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `VITI_RECETTES_DOUANES ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `VITI_RECETTES_DOUANES ${id} introuvable`);
  }
}
