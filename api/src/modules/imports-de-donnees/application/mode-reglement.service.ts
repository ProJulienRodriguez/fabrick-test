import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { ModeReglement } from '../domain/mode-reglement';
import { ModeReglementRepository } from './ports/mode-reglement.repository';

/**
 * Cas d'usage de la ressource MODE_REGLEMENT. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class ModeReglementService {
  constructor(private readonly repository: ModeReglementRepository) {}

  list(): Promise<ModeReglement[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<ModeReglement> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `MODE_REGLEMENT ${id} introuvable`);
    return row;
  }

  create(input: Partial<ModeReglement>): Promise<ModeReglement> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<ModeReglement>): Promise<ModeReglement> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `MODE_REGLEMENT ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `MODE_REGLEMENT ${id} introuvable`);
  }
}
