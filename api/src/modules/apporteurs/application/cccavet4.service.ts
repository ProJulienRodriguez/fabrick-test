import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { Cccavet4 } from '../domain/cccavet4';
import { Cccavet4Repository } from './ports/cccavet4.repository';

/**
 * Cas d'usage de la ressource CCCAVET4. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class Cccavet4Service {
  constructor(private readonly repository: Cccavet4Repository) {}

  list(): Promise<Cccavet4[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<Cccavet4> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `CCCAVET4 ${id} introuvable`);
    return row;
  }

  create(input: Partial<Cccavet4>): Promise<Cccavet4> {
    // Règles d'origine relevées sur les écrans (à réécrire ici) :
    // - [Fen_Import_VIOLES/RAD_VALIDE/R1] Fen_Import_VIOLES › Valider : si Dialogue("Confirmez-vous l'importation des fichiers de Violes ?") = 2 → le message « Confirmez-vous l'importation des fichiers de Violes ? » est affiché
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<Cccavet4>): Promise<Cccavet4> {
    // Règles d'origine relevées sur les écrans (à réécrire ici) :
    // - [Menu/Menu_Import_IBAN/R1] Fen_Principale › bouton « Imports apporteurs » › Importation des IBAN : si fOuvre(sCheminDest, foCréationSiInexistant + foLectureEcriture) = -1 → le message « Import IBAN [ErreurInfo(errMessage)] » est affiché
    // - [Menu/Menu_Import_IBAN/R2] Fen_Principale › bouton « Imports apporteurs » › Importation des IBAN : si PAS (HLitRecherchePremier(CCCAVET4, IDCCCAVET4, nIdRib)) → le message « Modalité de paiement id [nIdRib] introuvable » est affiché
    // - [Gestion_Niveau_Securite/Demande_Autorisation/R1] Fen_Principale › bouton « Imports apporteurs » › Importation des IBAN : si Saisie(<§?150EB3FC0190A5FD§>, sMotDePasse, sQuestion) = 1 ET SansEspace(sMotDePasse) <> "" ET PAS (nNiveauAccorde > 0 ET nNiveauAccorde <= nNiveauDemande) → le message « Accès protégé niveau [nNiveauDemande] refusé. » est affiché
    // - [Ecrans/Affiche_Menu_Par_Module/R1] Fen_Principale › bouton « Imports apporteurs » › Importation des IBAN : si nID_Module < 0 OU nID_Module > 5 → le message « N° de module [nID_Module] incorrect dans fonction WCP2_Ecran:Affiche_Menu_Par_Module » est affiché
    // - [Gestion_Granit/Ouvrir_Application/R1] Fen_Principale › bouton « Imports apporteurs » › Importation des IBAN : si Gestion_Granit.bGranitActif ET PAS CMP_Securite.S__OuvrirUneApplication(LaRaisonSociale, CodeApplication, NumeroDeVersion, DateVersion) → le message « Abandon du programme [CMP_Securite.S__RaisonEchec()] » est affiché
    // - [Gestion_Granit/Ouvrir_Application/R2] Fen_Principale › bouton « Imports apporteurs » › Importation des IBAN : si Gestion_Granit.bGranitActif ET PAS CMP_Securite.S__UserLogin() → le message « Le nombre de poste connecté dépasse le nombre de poste autorisé par votre licence » est affiché
    // - [clSelection/Selectionner/R1] Fen_Principale › bouton « Imports apporteurs » › Importation des IBAN : si PAS (Ouvre(FEN_selection, objet, bConstruitListe, bCompteNombre, bFocusPremierChamp)) → `maSelection:Selectionner` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // - [clREJETSIMPORTS/RejetFin/R1] Fen_Principale › bouton « Imports apporteurs » › Importation des IBAN : si TableauOccurrence(:ttabelements) > 0 → `rejetImport.RejetFin` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `CCCAVET4 ${id} introuvable`);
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
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `CCCAVET4 ${id} introuvable`);
  }
}
