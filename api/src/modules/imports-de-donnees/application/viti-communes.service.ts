import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { VitiCommunes } from '../domain/viti-communes';
import { VitiCommunesRepository } from './ports/viti-communes.repository';

/**
 * Cas d'usage de la ressource VITI_COMMUNES. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class VitiCommunesService {
  constructor(private readonly repository: VitiCommunesRepository) {}

  list(): Promise<VitiCommunes[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<VitiCommunes> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `VITI_COMMUNES ${id} introuvable`);
    return row;
  }

  create(input: Partial<VitiCommunes>): Promise<VitiCommunes> {
    // Règles d'origine relevées sur les écrans (à réécrire ici) :
    // - [Fen_Import_VIOLES/RAD_VALIDE/R1] Fen_Import_VIOLES › Valider : si Dialogue("Confirmez-vous l'importation des fichiers de Violes ?") = 2 → le message « Confirmez-vous l'importation des fichiers de Violes ? » est affiché
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<VitiCommunes>): Promise<VitiCommunes> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `VITI_COMMUNES ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `VITI_COMMUNES ${id} introuvable`);
  }
}
