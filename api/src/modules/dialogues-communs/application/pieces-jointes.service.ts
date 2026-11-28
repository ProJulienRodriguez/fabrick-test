import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { PiecesJointes } from '../domain/pieces-jointes';
import { PiecesJointesRepository } from './ports/pieces-jointes.repository';

/**
 * Cas d'usage de la ressource Pieces_Jointes. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class PiecesJointesService {
  constructor(private readonly repository: PiecesJointesRepository) {}

  list(): Promise<PiecesJointes[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<PiecesJointes> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `Pieces_Jointes ${id} introuvable`);
    return row;
  }

  create(input: Partial<PiecesJointes>): Promise<PiecesJointes> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<PiecesJointes>): Promise<PiecesJointes> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `Pieces_Jointes ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `Pieces_Jointes ${id} introuvable`);
  }
}
