import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { Apporteurs } from '../domain/apporteurs';
import { ApporteursRepository } from './ports/apporteurs.repository';

/**
 * Cas d'usage de la ressource APPORTEURS. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class ApporteursService {
  constructor(private readonly repository: ApporteursRepository) {}

  list(): Promise<Apporteurs[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<Apporteurs> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `APPORTEURS ${id} introuvable`);
    return row;
  }

  create(input: Partial<Apporteurs>): Promise<Apporteurs> {
    // Règles d'origine relevées sur les écrans (à réécrire ici) :
    // - [Fen_Import_Apporteurs/RAD_VALIDE/R1] Fen_Import_Apporteurs › Valider : si Dialogue("Confirmez-vous l'importation du fichier apporteur ?") = 2 → le message « Confirmez-vous l'importation du fichier apporteur ? » est affiché
    // - [Fen_Import_VIOLES/RAD_VALIDE/R1] Fen_Import_VIOLES › Valider : si Dialogue("Confirmez-vous l'importation des fichiers de Violes ?") = 2 → le message « Confirmez-vous l'importation des fichiers de Violes ? » est affiché
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<Apporteurs>): Promise<Apporteurs> {
    // Règles d'origine relevées sur les écrans (à réécrire ici) :
    // - [Menu/Menu_Fin_De_Campagne/R1] Fen_Principale › Fin de campagne : si Ecrans.MDIRenvoie_Nbre_Fenetres_Ouvertes(Faux) > 0 → le message « Veuillez fermer toutes les fenêtres avant de procéder à la fin de campagne. » est affiché
    // - [Menu/Menu_Fin_De_Campagne/R2] Fen_Principale › Fin de campagne : si PAS DateValide(dDateCloturePart) → le message « Veuillez renseigner la date de clôture des parts dans Accueil-->Paramètres-->Préférences avant de procéder à la fin de campagne. » est affiché
    // - [Menu/Menu_Fin_De_Campagne/R3] Fen_Principale › Fin de campagne : si OuiNon(nON, "Vous allez effectuer la fin de campagne.", "Confirmez-vous votre choix ?") = Non → le message « Vous allez effectuer la fin de campagne. Confirmez-vous votre choix ? » est affiché
    // - [Menu/Menu_Fin_De_Campagne/R4] Fen_Principale › Fin de campagne : si OuiNon(Non, "ATTENTION : 2ème confirmation, ce choix est irréversible.", "Vous allez effectuer la fin de campagne.", "Confirmez-vous votre choix ?") = Non → le message « ATTENTION : 2ème confirmation, ce choix est irréversible. Vous allez effectuer la fin de campagne. Confirmez-vous votre choix ? » est affiché
    // - [Menu/Menu_Fin_De_Campagne/R5] Fen_Principale › Fin de campagne : si Gestion_Niveau_Securite.Demande_Autorisation(3, "Fin de campagne", "Saisissez le mot de passe pour confirmer la fin de la campagne : " + variables.nCampagneEnCours, Faux) ET htrouve(SOCIETE) ET Bcampagne_deja_ouverte → le message « La campagne [nCampagne] a déjà été ouverte. Le report des compléments Apporteurs ne sera pas effectué. » est affiché
    // - [Composant_Parametres/Parametre_Lit/R1] Fen_Principale › Fin de campagne : si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « La famille doit être compris entre 0 et 50 caractéres » est affiché
    // - [Composant_Parametres/Parametre_Lit/R2] Fen_Principale › Fin de campagne : si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « La clé doit être compris entre 0 et 50 caractéres » est affiché
    // - [Composant_Parametres/Parametre_Lit/R3] Fen_Principale › Fin de campagne : si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // - [Composant_Parametres/Est_Parametre_Valide/R1] Fen_Principale › Fin de campagne : si PAS (HLitRecherchePremier(SYS_PARAMS_DEFINITIONS, FamilleClef, [sFamille, sClef])) → `Est_Parametre_Valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // - [Gestion_Niveau_Securite/Demande_Autorisation/R1] Fen_Principale › Fin de campagne : si Saisie(<§?150EB3FC0190A5FD§>, sMotDePasse, sQuestion) = 1 ET SansEspace(sMotDePasse) <> "" ET PAS (nNiveauAccorde > 0 ET nNiveauAccorde <= nNiveauDemande) → le message « Accès protégé niveau [nNiveauDemande] refusé. » est affiché
    // - [Gestion_Apporteurs/RecalculDate_Fin_Engagement/R1] Fen_Principale › Fin de campagne : si PAS bSilencieux _ET_ OuiNon(Oui, "Confirmez-vous le recalcul de la date de fin d'engagement des apporteurs ?", "Durée d'engagement : " + nDureeEngagement + " an(s)", "Engagement sera validé au " + DateVersChaîne(sDateJour)) = Non → le message « Confirmez-vous le recalcul de la date de fin d'engagement des apporteurs ? Durée d'engagement : [nDureeEngagement] an(s) Engagement sera validé au [DateVersChaîne(sDateJour)] » est affiché
    // - [Menu/Menu_Import_Nom_Avec_Civilite_UCVA/R1] Fen_Principale › bouton « Imports apporteurs » › importation Nom/Nom exploitation avec civilité UCVA : si fOuvre(sCheminDest, foCréationSiInexistant + foLectureEcriture) = -1 → le message « Importation Nom/Nom exploitation AVEC civilité UCVA [ErreurInfo(errMessage)] » est affiché
    // - [Menu/Menu_Import_Nom_Avec_Civilite_UCVA/R2] Fen_Principale › bouton « Imports apporteurs » › importation Nom/Nom exploitation avec civilité UCVA : si SansEspace(sNom) <> "" ET ExtraitChaîne(sLigne, 52, ";") <> eot ET PAS (HLitRecherchePremier(APPORTEURS, CODE_APPORTEUR, sCode_apporteur, hBlocageEcriture)) → le message « Apporteur Code : [sCode_apporteur] Nom : [sNom] introuvable » est affiché
    // - [Gestion_Niveau_Securite/Demande_Autorisation/R1] Fen_Principale › bouton « Imports apporteurs » › importation Nom/Nom exploitation avec civilité UCVA : si Saisie(<§?150EB3FC0190A5FD§>, sMotDePasse, sQuestion) = 1 ET SansEspace(sMotDePasse) <> "" ET PAS (nNiveauAccorde > 0 ET nNiveauAccorde <= nNiveauDemande) → le message « Accès protégé niveau [nNiveauDemande] refusé. » est affiché
    // - [Ecrans/Affiche_Menu_Par_Module/R1] Fen_Principale › bouton « Imports apporteurs » › importation Nom/Nom exploitation avec civilité UCVA : si nID_Module < 0 OU nID_Module > 5 → le message « N° de module [nID_Module] incorrect dans fonction WCP2_Ecran:Affiche_Menu_Par_Module » est affiché
    // - [Gestion_Granit/Ouvrir_Application/R1] Fen_Principale › bouton « Imports apporteurs » › importation Nom/Nom exploitation avec civilité UCVA : si Gestion_Granit.bGranitActif ET PAS CMP_Securite.S__OuvrirUneApplication(LaRaisonSociale, CodeApplication, NumeroDeVersion, DateVersion) → le message « Abandon du programme [CMP_Securite.S__RaisonEchec()] » est affiché
    // - [Gestion_Granit/Ouvrir_Application/R2] Fen_Principale › bouton « Imports apporteurs » › importation Nom/Nom exploitation avec civilité UCVA : si Gestion_Granit.bGranitActif ET PAS CMP_Securite.S__UserLogin() → le message « Le nombre de poste connecté dépasse le nombre de poste autorisé par votre licence » est affiché
    // - [clSelection/Selectionner/R1] Fen_Principale › bouton « Imports apporteurs » › importation Nom/Nom exploitation avec civilité UCVA : si PAS (Ouvre(FEN_selection, objet, bConstruitListe, bCompteNombre, bFocusPremierChamp)) → `maSelection:Selectionner` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // - [clREJETSIMPORTS/RejetFin/R1] Fen_Principale › bouton « Imports apporteurs » › importation Nom/Nom exploitation avec civilité UCVA : si TableauOccurrence(:ttabelements) > 0 → `rejetImport.RejetFin` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // - [Gestion_Apporteurs/RecalculDate_Fin_Engagement/R1] Fen_Principale › bouton « Utilitaires apporteurs » › Recalcul de la date de fin d'engagement : si PAS bSilencieux _ET_ OuiNon(Oui, "Confirmez-vous le recalcul de la date de fin d'engagement des apporteurs ?", "Durée d'engagement : " + nDureeEngagement + " an(s)", "Engagement sera validé au " + DateVersChaîne(sDateJour)) = Non → le message « Confirmez-vous le recalcul de la date de fin d'engagement des apporteurs ? Durée d'engagement : [nDureeEngagement] an(s) Engagement sera validé au [DateVersChaîne(sDateJour)] » est affiché
    // - [Composant_Parametres/Parametre_Lit/R1] Fen_Principale › bouton « Utilitaires apporteurs » › Recalcul de la date de fin d'engagement : si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « La famille doit être compris entre 0 et 50 caractéres » est affiché
    // - [Composant_Parametres/Parametre_Lit/R2] Fen_Principale › bouton « Utilitaires apporteurs » › Recalcul de la date de fin d'engagement : si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « La clé doit être compris entre 0 et 50 caractéres » est affiché
    // - [Composant_Parametres/Parametre_Lit/R3] Fen_Principale › bouton « Utilitaires apporteurs » › Recalcul de la date de fin d'engagement : si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // - [Composant_Parametres/Est_Parametre_Valide/R1] Fen_Principale › bouton « Utilitaires apporteurs » › Recalcul de la date de fin d'engagement : si PAS (HLitRecherchePremier(SYS_PARAMS_DEFINITIONS, FamilleClef, [sFamille, sClef])) → `Est_Parametre_Valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // - [Fen_Import_VIOLES/RAD_VALIDE/R1] Fen_Import_VIOLES › Valider : si Dialogue("Confirmez-vous l'importation des fichiers de Violes ?") = 2 → le message « Confirmez-vous l'importation des fichiers de Violes ? » est affiché
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `APPORTEURS ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `APPORTEURS ${id} introuvable`);
  }
}
