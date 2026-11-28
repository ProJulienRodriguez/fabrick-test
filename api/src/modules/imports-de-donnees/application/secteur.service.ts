import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { Secteur } from '../domain/secteur';
import { SecteurRepository } from './ports/secteur.repository';

/**
 * Cas d'usage de la ressource SECTEUR. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class SecteurService {
  constructor(private readonly repository: SecteurRepository) {}

  list(): Promise<Secteur[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<Secteur> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `SECTEUR ${id} introuvable`);
    return row;
  }

  create(input: Partial<Secteur>): Promise<Secteur> {
    // Règles d'origine relevées sur les écrans (à réécrire ici) :
    // - [Fen_Import_VIOLES/RAD_VALIDE/R1] Fen_Import_VIOLES › Valider : si Dialogue("Confirmez-vous l'importation des fichiers de Violes ?") = 2 → le message « Confirmez-vous l'importation des fichiers de Violes ? » est affiché
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<Secteur>): Promise<Secteur> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `SECTEUR ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `SECTEUR ${id} introuvable`);
  }
}
