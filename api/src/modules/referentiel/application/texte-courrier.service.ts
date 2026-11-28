import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { TexteCourrier } from '../domain/texte-courrier';
import { TexteCourrierRepository } from './ports/texte-courrier.repository';

/**
 * Cas d'usage de la ressource TEXTE_COURRIER. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class TexteCourrierService {
  constructor(private readonly repository: TexteCourrierRepository) {}

  list(): Promise<TexteCourrier[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<TexteCourrier> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `TEXTE_COURRIER ${id} introuvable`);
    return row;
  }

  create(input: Partial<TexteCourrier>): Promise<TexteCourrier> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<TexteCourrier>): Promise<TexteCourrier> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `TEXTE_COURRIER ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `TEXTE_COURRIER ${id} introuvable`);
  }
}
