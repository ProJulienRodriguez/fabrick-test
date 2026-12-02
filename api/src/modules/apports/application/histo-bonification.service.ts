import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { HistoBonification } from '../domain/histo-bonification';
import { HistoBonificationRepository } from './ports/histo-bonification.repository';

/**
 * Cas d'usage de la ressource HISTO_BONIFICATION. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class HistoBonificationService {
  constructor(private readonly repository: HistoBonificationRepository) {}

  list(): Promise<HistoBonification[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<HistoBonification> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `HISTO_BONIFICATION ${id} introuvable`);
    return row;
  }

  create(input: Partial<HistoBonification>): Promise<HistoBonification> {
    // Règles d'origine : HISTO_BONIFICATION n'est écrite que par Appliquer la bonification de degré › Valider ([COM-R42] à
    // [COM-R46], [COM-R12], [COM-R41]), traduite dans BonificationDegreService (POST /api/apports/bonification-degre).
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<HistoBonification>): Promise<HistoBonification> {
    // Règles d'origine : voir `create` (BonificationDegreService).
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `HISTO_BONIFICATION ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `HISTO_BONIFICATION ${id} introuvable`);
  }
}
