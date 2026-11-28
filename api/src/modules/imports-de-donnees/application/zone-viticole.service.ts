import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { ZoneViticole } from '../domain/zone-viticole';
import { ZoneViticoleRepository } from './ports/zone-viticole.repository';

/**
 * Cas d'usage de la ressource ZONE_VITICOLE. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class ZoneViticoleService {
  constructor(private readonly repository: ZoneViticoleRepository) {}

  list(): Promise<ZoneViticole[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<ZoneViticole> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `ZONE_VITICOLE ${id} introuvable`);
    return row;
  }

  create(input: Partial<ZoneViticole>): Promise<ZoneViticole> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<ZoneViticole>): Promise<ZoneViticole> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `ZONE_VITICOLE ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `ZONE_VITICOLE ${id} introuvable`);
  }
}
