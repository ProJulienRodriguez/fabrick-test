import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { DeclarationRecolte } from '../domain/declaration-recolte';
import { ecrireDansLeDepot } from './ecriture-du-depot';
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
    // Règles de ZI_DR_SV8 sur DECLARATION_RECOLTE (saisie, campagne, SV8 du produit par défaut, suppression confirmée) :
    // SaisieDeclarationsService (POST /api/declaration_recolte/saisie, …/:id/supprimer).
    // [COM-R11] : un échec d'écriture renvoie le message « [22] » (domain/rules/echec-enregistrement.ts, DECISIONS.md
    // l. 1833-1837) ; texte du message 22 à remplacer à réception de l'export des messages.
    // [IMP-R42] : importation des données de Violes (lot L18, module imports-de-donnees).
    // Règles d'origine relevées sur les écrans (à réécrire ici) :
    // - [COM-R11] ZI_DR_SV8 › Voir : si HFichierExiste(Fichier) ET PAS WL.Henregistre(Fichier) → le message « [22] » est affiché
    // - [IMP-R42] Importation des données de Violes › Valider : si Dialogue("Confirmez-vous l'importation des fichiers de Violes ?") = 2 → le message « Confirmez-vous l'importation des fichiers de Violes ? » est affiché
    return ecrireDansLeDepot(() => this.repository.create(input));
  }

  async update(id: string, input: Partial<DeclarationRecolte>): Promise<DeclarationRecolte> {
    // [COM-R239] (Recalcul du rendement kg/hl de la DR, écran principal) : attend le lot L10 (DECISIONS.md « Scénarios du
    // lot L0 qui attendent un autre lot ») ; À reprendre pour le calcul lui-même : Gestion_DR.Renvoi_Rendement_Marcs_Kg_Hl
    // lit la requête REQ_PoidsVolumeApport_Apporteurs, absente des documents.
    // [COM-R11] : un échec d'écriture renvoie le message « [22] » (voir la création).
    // Règles d'origine relevées sur les écrans (à réécrire ici) :
    // - [COM-R239] Ecran Principal › bouton « Utilitaires apporteurs » › Recalcul du rendement kg/hl de la DR : si ouinon(oui, "Confirmez-vous le recalcul du rendement kg/hl de la DR ?") = non → le message « Confirmez-vous le recalcul du rendement kg/hl de la DR ? » est affiché
    // - [COM-R11] ZI_DR_SV8 › Voir : si HFichierExiste(Fichier) ET PAS WL.Henregistre(Fichier) → le message « [22] » est affiché
    const row = await ecrireDansLeDepot(() => this.repository.update(id, input));
    if (!row) throw new BusinessError('not_found', `DECLARATION_RECOLTE ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `DECLARATION_RECOLTE ${id} introuvable`);
  }
}
