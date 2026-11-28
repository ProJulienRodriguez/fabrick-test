import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { ApporteursContacts } from '../domain/apporteurs-contacts';
import { ApporteursContactsRepository } from './ports/apporteurs-contacts.repository';

/**
 * Cas d'usage de la ressource APPORTEURS_CONTACTS. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class ApporteursContactsService {
  constructor(private readonly repository: ApporteursContactsRepository) {}

  list(): Promise<ApporteursContacts[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<ApporteursContacts> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `APPORTEURS_CONTACTS ${id} introuvable`);
    return row;
  }

  create(input: Partial<ApporteursContacts>): Promise<ApporteursContacts> {
    // Règles d'origine relevées sur les écrans (à réécrire ici) :
    // - [Fen_Import_Apporteurs/RAD_VALIDE/R1] Fen_Import_Apporteurs › Valider : si Dialogue("Confirmez-vous l'importation du fichier apporteur ?") = 2 → le message « Confirmez-vous l'importation du fichier apporteur ? » est affiché
    // - [Fen_Import_Contacts/RAD_VALIDE/R1] Fen_Import_Contacts › Valider : si Dialogue("Confirmez-vous l'importation du fichier contact ?") = 2 → le message « Confirmez-vous l'importation du fichier contact ? » est affiché
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<ApporteursContacts>): Promise<ApporteursContacts> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `APPORTEURS_CONTACTS ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    // Règles d'origine relevées sur les écrans (à réécrire ici) :
    // - [Fiche_APPORTEURS/Supprimer_Selection_P1_3/R1] Fiche_APPORTEURS › Enlever : si OuiNon("Dissocier ce contact de l'apporteur ?") <> Oui → le message « Dissocier ce contact de l'apporteur ? » est affiché
    // - [Fiche_APPORTEURS/Supprimer_Selection_P1_6/R1] Fiche_APPORTEURS › Enlever : si OuiNon("Supprimer ce mouvement de part sociale ?") <> Oui → le message « Supprimer ce mouvement de part sociale ? » est affiché
    // - [BDD/Controle_Avant_Modifications/R1] Fiche_APPORTEURS › Enlever : si sTable = PARTS_HISTORIQUE_MVT..nom ET nAction = 3 ET FicDonnees_Controle_Avant_Suppression:CHERCHE_DANS_SELECTION("RIGHT(NUM_ORDRE,1)='2'", Vrai) > 0 → le message « La sélection possède des mouvements de contrepartie Suppression impossible » est affiché
    // - [BDD/Controle_Avant_Modifications/R2] Fiche_APPORTEURS › Enlever : si sTable = PARTS_HISTORIQUE_MVT..nom ET nAction = 3 ET PAS (FicDonnees_Controle_Avant_Suppression:CHERCHE_DANS_SELECTION("RIGHT(NUM_ORDRE,1)='2'", Vrai) > 0) ET FicDonnees_Controle_Avant_Suppression:CHERCHE_DANS_SELECTION("MOUVEMENT_VALIDE=1", Vrai) > 0 → le message « La sélection possède des mouvements validés Suppression impossible » est affiché
    // - [Gestion_Niveau_Securite/Demande_Autorisation/R1] Fiche_APPORTEURS › Enlever : si Saisie(<§?150EB3FC0190A5FD§>, sMotDePasse, sQuestion) = 1 ET SansEspace(sMotDePasse) <> "" ET PAS (nNiveauAccorde > 0 ET nNiveauAccorde <= nNiveauDemande) → le message « Accès protégé niveau [nNiveauDemande] refusé. » est affiché
    // - [Fiche_APPORTEURS/Supprimer_Selection_P1_7/R1] Fiche_APPORTEURS › Enlever : si OuiNon("Supprimer cet IBAN ?") <> Oui → le message « Supprimer cet IBAN ? » est affiché
    // - [Fiche_APPORTEURS/Supprimer_Selection_P1_3/R1] Fiche_APPORTEURS › Supprimer : si OuiNon("Dissocier ce contact de l'apporteur ?") <> Oui → le message « Dissocier ce contact de l'apporteur ? » est affiché
    // - [Fiche_APPORTEURS/Supprimer_Selection_P1_6/R1] Fiche_APPORTEURS › Supprimer : si OuiNon("Supprimer ce mouvement de part sociale ?") <> Oui → le message « Supprimer ce mouvement de part sociale ? » est affiché
    // - [BDD/Controle_Avant_Modifications/R1] Fiche_APPORTEURS › Supprimer : si sTable = PARTS_HISTORIQUE_MVT..nom ET nAction = 3 ET FicDonnees_Controle_Avant_Suppression:CHERCHE_DANS_SELECTION("RIGHT(NUM_ORDRE,1)='2'", Vrai) > 0 → le message « La sélection possède des mouvements de contrepartie Suppression impossible » est affiché
    // - [BDD/Controle_Avant_Modifications/R2] Fiche_APPORTEURS › Supprimer : si sTable = PARTS_HISTORIQUE_MVT..nom ET nAction = 3 ET PAS (FicDonnees_Controle_Avant_Suppression:CHERCHE_DANS_SELECTION("RIGHT(NUM_ORDRE,1)='2'", Vrai) > 0) ET FicDonnees_Controle_Avant_Suppression:CHERCHE_DANS_SELECTION("MOUVEMENT_VALIDE=1", Vrai) > 0 → le message « La sélection possède des mouvements validés Suppression impossible » est affiché
    // - [Gestion_Niveau_Securite/Demande_Autorisation/R1] Fiche_APPORTEURS › Supprimer : si Saisie(<§?150EB3FC0190A5FD§>, sMotDePasse, sQuestion) = 1 ET SansEspace(sMotDePasse) <> "" ET PAS (nNiveauAccorde > 0 ET nNiveauAccorde <= nNiveauDemande) → le message « Accès protégé niveau [nNiveauDemande] refusé. » est affiché
    // - [Fiche_APPORTEURS/Supprimer_Selection_P1_7/R1] Fiche_APPORTEURS › Supprimer : si OuiNon("Supprimer cet IBAN ?") <> Oui → le message « Supprimer cet IBAN ? » est affiché
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `APPORTEURS_CONTACTS ${id} introuvable`);
  }
}
