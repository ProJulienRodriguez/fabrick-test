import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { Zcodespostaux } from '../domain/zcodespostaux';
import { ZcodespostauxRepository } from './ports/zcodespostaux.repository';

/**
 * Cas d'usage de la ressource ZCODESPOSTAUX. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class ZcodespostauxService {
  constructor(private readonly repository: ZcodespostauxRepository) {}

  list(): Promise<Zcodespostaux[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<Zcodespostaux> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `ZCODESPOSTAUX ${id} introuvable`);
    return row;
  }

  create(input: Partial<Zcodespostaux>): Promise<Zcodespostaux> {
    // Règles d'origine relevées sur les écrans (à réécrire ici) :
    // - [Fen_Import_Apporteurs/RAD_VALIDE/R1] Fen_Import_Apporteurs › Valider : si Dialogue("Confirmez-vous l'importation du fichier apporteur ?") = 2 → le message « Confirmez-vous l'importation du fichier apporteur ? » est affiché
    // - [Fen_Import_Contacts/RAD_VALIDE/R1] Fen_Import_Contacts › Valider : si Dialogue("Confirmez-vous l'importation du fichier contact ?") = 2 → le message « Confirmez-vous l'importation du fichier contact ? » est affiché
    // - [Fen_Import_VIOLES/RAD_VALIDE/R1] Fen_Import_VIOLES › Valider : si Dialogue("Confirmez-vous l'importation des fichiers de Violes ?") = 2 → le message « Confirmez-vous l'importation des fichiers de Violes ? » est affiché
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<Zcodespostaux>): Promise<Zcodespostaux> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `ZCODESPOSTAUX ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `ZCODESPOSTAUX ${id} introuvable`);
  }
}
