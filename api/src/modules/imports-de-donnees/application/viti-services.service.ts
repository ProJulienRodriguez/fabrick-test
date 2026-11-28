import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { VitiServices } from '../domain/viti-services';
import { VitiServicesRepository } from './ports/viti-services.repository';

/**
 * Cas d'usage de la ressource VITI_SERVICES. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class VitiServicesService {
  constructor(private readonly repository: VitiServicesRepository) {}

  list(): Promise<VitiServices[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<VitiServices> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `VITI_SERVICES ${id} introuvable`);
    return row;
  }

  create(input: Partial<VitiServices>): Promise<VitiServices> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<VitiServices>): Promise<VitiServices> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `VITI_SERVICES ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `VITI_SERVICES ${id} introuvable`);
  }
}
