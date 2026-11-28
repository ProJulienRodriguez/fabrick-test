import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { SysParamsDefinitions } from '../domain/sys-params-definitions';
import { SysParamsDefinitionsRepository } from './ports/sys-params-definitions.repository';

/**
 * Cas d'usage de la ressource SYS_PARAMS_DEFINITIONS. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class SysParamsDefinitionsService {
  constructor(private readonly repository: SysParamsDefinitionsRepository) {}

  list(): Promise<SysParamsDefinitions[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<SysParamsDefinitions> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `SYS_PARAMS_DEFINITIONS ${id} introuvable`);
    return row;
  }

  create(input: Partial<SysParamsDefinitions>): Promise<SysParamsDefinitions> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<SysParamsDefinitions>): Promise<SysParamsDefinitions> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `SYS_PARAMS_DEFINITIONS ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `SYS_PARAMS_DEFINITIONS ${id} introuvable`);
  }
}
