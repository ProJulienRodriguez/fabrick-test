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
    // Règle d'origine relevée sur les écrans : elle porte sur « Valider » de l'import Violes, pas sur la création d'une
    // commune par la fiche ; traduite dans domain/rules/confirmation-import.ts et appliquée par :
    // - [IMP-R42] Importation des données de Violes › Valider : ImportsTraitementsService.importerVioles.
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
