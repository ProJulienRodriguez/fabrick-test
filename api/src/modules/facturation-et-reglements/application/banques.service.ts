import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { Banques } from '../domain/banques';
import { BanquesRepository } from './ports/banques.repository';

/**
 * Cas d'usage de la ressource BANQUES. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class BanquesService {
  constructor(private readonly repository: BanquesRepository) {}

  list(): Promise<Banques[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<Banques> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `BANQUES ${id} introuvable`);
    return row;
  }

  create(input: Partial<Banques>): Promise<Banques> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<Banques>): Promise<Banques> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `BANQUES ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `BANQUES ${id} introuvable`);
  }
}
