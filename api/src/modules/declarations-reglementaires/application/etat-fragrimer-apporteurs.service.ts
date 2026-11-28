import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { EtatFragrimerApporteurs } from '../domain/etat-fragrimer-apporteurs';
import { EtatFragrimerApporteursRepository } from './ports/etat-fragrimer-apporteurs.repository';

/**
 * Cas d'usage de la ressource ETAT_FRAGRIMER_APPORTEURS. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class EtatFragrimerApporteursService {
  constructor(private readonly repository: EtatFragrimerApporteursRepository) {}

  list(): Promise<EtatFragrimerApporteurs[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<EtatFragrimerApporteurs> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `ETAT_FRAGRIMER_APPORTEURS ${id} introuvable`);
    return row;
  }

  create(input: Partial<EtatFragrimerApporteurs>): Promise<EtatFragrimerApporteurs> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<EtatFragrimerApporteurs>): Promise<EtatFragrimerApporteurs> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `ETAT_FRAGRIMER_APPORTEURS ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `ETAT_FRAGRIMER_APPORTEURS ${id} introuvable`);
  }
}
