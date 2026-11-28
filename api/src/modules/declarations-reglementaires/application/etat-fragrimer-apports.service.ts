import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { EtatFragrimerApports } from '../domain/etat-fragrimer-apports';
import { EtatFragrimerApportsRepository } from './ports/etat-fragrimer-apports.repository';

/**
 * Cas d'usage de la ressource ETAT_FRAGRIMER_APPORTS. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class EtatFragrimerApportsService {
  constructor(private readonly repository: EtatFragrimerApportsRepository) {}

  list(): Promise<EtatFragrimerApports[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<EtatFragrimerApports> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `ETAT_FRAGRIMER_APPORTS ${id} introuvable`);
    return row;
  }

  create(input: Partial<EtatFragrimerApports>): Promise<EtatFragrimerApports> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<EtatFragrimerApports>): Promise<EtatFragrimerApports> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `ETAT_FRAGRIMER_APPORTS ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `ETAT_FRAGRIMER_APPORTS ${id} introuvable`);
  }
}
