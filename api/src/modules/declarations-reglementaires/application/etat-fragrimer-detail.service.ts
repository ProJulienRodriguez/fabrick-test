import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { EtatFragrimerDetail } from '../domain/etat-fragrimer-detail';
import { EtatFragrimerDetailRepository } from './ports/etat-fragrimer-detail.repository';

/**
 * Cas d'usage de la ressource ETAT_FRAGRIMER_DETAIL. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class EtatFragrimerDetailService {
  constructor(private readonly repository: EtatFragrimerDetailRepository) {}

  list(): Promise<EtatFragrimerDetail[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<EtatFragrimerDetail> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `ETAT_FRAGRIMER_DETAIL ${id} introuvable`);
    return row;
  }

  create(input: Partial<EtatFragrimerDetail>): Promise<EtatFragrimerDetail> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<EtatFragrimerDetail>): Promise<EtatFragrimerDetail> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `ETAT_FRAGRIMER_DETAIL ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `ETAT_FRAGRIMER_DETAIL ${id} introuvable`);
  }
}
