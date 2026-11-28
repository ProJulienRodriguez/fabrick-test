import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { DeclarationRecolte } from '../domain/declaration-recolte';
import { DeclarationRecolteRepository } from './ports/declaration-recolte.repository';

/**
 * Cas d'usage de la ressource DECLARATION_RECOLTE. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class DeclarationRecolteService {
  constructor(private readonly repository: DeclarationRecolteRepository) {}

  list(): Promise<DeclarationRecolte[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<DeclarationRecolte> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `DECLARATION_RECOLTE ${id} introuvable`);
    return row;
  }

  create(input: Partial<DeclarationRecolte>): Promise<DeclarationRecolte> {
    // Règles d'origine relevées sur les écrans (à réécrire ici) :
    // - [Surcharge_WL/HEnregistre/R1] ZI_DR_SV8 › Voir : si HFichierExiste(Fichier) ET PAS WL.Henregistre(Fichier) → le message « [22] » est affiché
    // - [Fen_Import_VIOLES/RAD_VALIDE/R1] Fen_Import_VIOLES › Valider : si Dialogue("Confirmez-vous l'importation des fichiers de Violes ?") = 2 → le message « Confirmez-vous l'importation des fichiers de Violes ? » est affiché
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<DeclarationRecolte>): Promise<DeclarationRecolte> {
    // Règles d'origine relevées sur les écrans (à réécrire ici) :
    // - [Gestion_Apporteurs/RecalculRendement_kg_hl_DR/R1] Fen_Principale › bouton « Utilitaires apporteurs » › Recalcul du rendement kg/hl de la DR : si ouinon(oui, "Confirmez-vous le recalcul du rendement kg/hl de la DR ?") = non → le message « Confirmez-vous le recalcul du rendement kg/hl de la DR ? » est affiché
    // - [Surcharge_WL/HEnregistre/R1] ZI_DR_SV8 › Voir : si HFichierExiste(Fichier) ET PAS WL.Henregistre(Fichier) → le message « [22] » est affiché
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `DECLARATION_RECOLTE ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `DECLARATION_RECOLTE ${id} introuvable`);
  }
}
