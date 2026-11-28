import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { ApportType } from '../domain/apport-type';
import { ApportTypeRepository } from './ports/apport-type.repository';

/**
 * Cas d'usage de la ressource APPORT_TYPE. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class ApportTypeService {
  constructor(private readonly repository: ApportTypeRepository) {}

  list(): Promise<ApportType[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<ApportType> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `APPORT_TYPE ${id} introuvable`);
    return row;
  }

  create(input: Partial<ApportType>): Promise<ApportType> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<ApportType>): Promise<ApportType> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `APPORT_TYPE ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `APPORT_TYPE ${id} introuvable`);
  }
}
