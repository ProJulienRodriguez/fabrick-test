import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { PartsCodemvt } from '../domain/parts-codemvt';
import { PartsCodemvtRepository } from './ports/parts-codemvt.repository';

/**
 * Cas d'usage de la ressource PARTS_CODEMVT. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class PartsCodemvtService {
  constructor(private readonly repository: PartsCodemvtRepository) {}

  list(): Promise<PartsCodemvt[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<PartsCodemvt> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `PARTS_CODEMVT ${id} introuvable`);
    return row;
  }

  create(input: Partial<PartsCodemvt>): Promise<PartsCodemvt> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<PartsCodemvt>): Promise<PartsCodemvt> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `PARTS_CODEMVT ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `PARTS_CODEMVT ${id} introuvable`);
  }
}
