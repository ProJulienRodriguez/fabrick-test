import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { ApportTransfert } from '../domain/apport-transfert';
import { ApportTransfertRepository } from './ports/apport-transfert.repository';

/**
 * Cas d'usage de la ressource APPORT_TRANSFERT. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class ApportTransfertService {
  constructor(private readonly repository: ApportTransfertRepository) {}

  list(): Promise<ApportTransfert[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<ApportTransfert> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `APPORT_TRANSFERT ${id} introuvable`);
    return row;
  }

  create(input: Partial<ApportTransfert>): Promise<ApportTransfert> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<ApportTransfert>): Promise<ApportTransfert> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `APPORT_TRANSFERT ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `APPORT_TRANSFERT ${id} introuvable`);
  }
}
