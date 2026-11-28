import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { JournalDeBord } from '../domain/journal-de-bord';
import { JournalDeBordRepository } from './ports/journal-de-bord.repository';

/**
 * Cas d'usage de la ressource JOURNAL_DE_BORD. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class JournalDeBordService {
  constructor(private readonly repository: JournalDeBordRepository) {}

  list(): Promise<JournalDeBord[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<JournalDeBord> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `JOURNAL_DE_BORD ${id} introuvable`);
    return row;
  }

  create(input: Partial<JournalDeBord>): Promise<JournalDeBord> {
    // Règles d'origine relevées sur les écrans (à réécrire ici) :
    // - [Composant_Parametres/Parametre_Lit/R1] Fen_Principale › Modification mot de passe administrateur : si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « La famille doit être compris entre 0 et 50 caractéres » est affiché
    // - [Composant_Parametres/Parametre_Lit/R2] Fen_Principale › Modification mot de passe administrateur : si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « La clé doit être compris entre 0 et 50 caractéres » est affiché
    // - [Composant_Parametres/Parametre_Lit/R3] Fen_Principale › Modification mot de passe administrateur : si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // - [Composant_Parametres/Est_Parametre_Valide/R1] Fen_Principale › Modification mot de passe administrateur : si PAS (HLitRecherchePremier(SYS_PARAMS_DEFINITIONS, FamilleClef, [sFamille, sClef])) → `Est_Parametre_Valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // - [Composant_Parametres/Parametre_Ecrit/R1] Fen_Principale › Modification mot de passe administrateur : si taille(sFamille) = 0 OU taille(sFamille) > 50 → le message « Famille : [sFamille] Clé : [sClef] La famille doit être compris entre 0 et 50 caractéres » est affiché
    // - [Composant_Parametres/Parametre_Ecrit/R2] Fen_Principale › Modification mot de passe administrateur : si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « Famille : [sFamille] Clé : [sClef] La clé doit être compris entre 0 et 50 caractéres » est affiché
    // - [Composant_Parametres/Parametre_Ecrit/R3] Fen_Principale › Modification mot de passe administrateur : si Taille(sValeur) > 255 → le message « Famille : [sFamille] Clé : [sClef] Valeur : [sValeur] La valeur doit être comprise entre 0 et 255 caractéres » est affiché
    // - [Composant_Parametres/Parametre_Ecrit/R4] Fen_Principale › Modification mot de passe administrateur : si bRetour ET PAS Est_Parametre_Valide(sFamille, sClef) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // - [Composant_Parametres/Parametre_Ecrit/R5] Fen_Principale › Modification mot de passe administrateur : si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "B" ET sValeur <> "0" ET sValeur <> "1" → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] doit être un booléen (0,1) » est affiché
    // - [Composant_Parametres/Parametre_Ecrit/R6] Fen_Principale › Modification mot de passe administrateur : si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "N" ET PAS EstNumérique(sValeur) → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] doit être numérique » est affiché
    // - [Composant_Parametres/Parametre_Ecrit/R7] Fen_Principale › Modification mot de passe administrateur : si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "N" ET NombreDecimale > SYS_PARAMS_DEFINITIONS.Nombre_Decimale → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme nombre de décimale(s) : [SYS_PARAMS_DEFINITIONS.Nombre_Decimale] » est affiché
    // - [Composant_Parametres/Parametre_Ecrit/R8] Fen_Principale › Modification mot de passe administrateur : si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "N" ET SYS_PARAMS_DEFINITIONS.Borne_Min <> "" ET val(sValeur) < val(SYS_PARAMS_DEFINITIONS.Borne_Min) → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne minimum : [SYS_PARAMS_DEFINITIONS.Borne_Min] » est affiché
    // - [Composant_Parametres/Parametre_Ecrit/R9] Fen_Principale › Modification mot de passe administrateur : si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "N" ET SYS_PARAMS_DEFINITIONS.Borne_Max <> "" ET val(sValeur) > val(SYS_PARAMS_DEFINITIONS.Borne_Max) → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne maximum : [SYS_PARAMS_DEFINITIONS.Borne_Max] » est affiché
    // - [Composant_Parametres/Parametre_Ecrit/R10] Fen_Principale › Modification mot de passe administrateur : si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "D" ET PAS DateValide(sValeur) ET sValeur <> "" → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] doit être une date » est affiché
    // - [Composant_Parametres/Parametre_Ecrit/R11] Fen_Principale › Modification mot de passe administrateur : si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "D" ET SYS_PARAMS_DEFINITIONS.Borne_Min <> "" ET val(sValeur) < val(SYS_PARAMS_DEFINITIONS.Borne_Min) → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne minimum : [DateVersChaîne(SYS_PARAMS_DEFINITIONS.Borne_Min)] » est affiché
    // - [Composant_Parametres/Parametre_Ecrit/R12] Fen_Principale › Modification mot de passe administrateur : si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "D" ET SYS_PARAMS_DEFINITIONS.Borne_Max <> "" ET val(sValeur) > val(SYS_PARAMS_DEFINITIONS.Borne_Max) → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne maximum : [DateVersChaîne(SYS_PARAMS_DEFINITIONS.Borne_Max)] » est affiché
    // - [Composant_Parametres/Parametre_Lit/R1] Fen_Principale › Génération mot de passe utilisateur : si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « La famille doit être compris entre 0 et 50 caractéres » est affiché
    // - [Composant_Parametres/Parametre_Lit/R2] Fen_Principale › Génération mot de passe utilisateur : si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « La clé doit être compris entre 0 et 50 caractéres » est affiché
    // - [Composant_Parametres/Parametre_Lit/R3] Fen_Principale › Génération mot de passe utilisateur : si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // - [Composant_Parametres/Est_Parametre_Valide/R1] Fen_Principale › Génération mot de passe utilisateur : si PAS (HLitRecherchePremier(SYS_PARAMS_DEFINITIONS, FamilleClef, [sFamille, sClef])) → `Est_Parametre_Valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // - [Composant_Parametres/Parametre_Lit/R1] Fen_Principale › Mode administrateur : si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « La famille doit être compris entre 0 et 50 caractéres » est affiché
    // - [Composant_Parametres/Parametre_Lit/R2] Fen_Principale › Mode administrateur : si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « La clé doit être compris entre 0 et 50 caractéres » est affiché
    // - [Composant_Parametres/Parametre_Lit/R3] Fen_Principale › Mode administrateur : si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // - [Composant_Parametres/Est_Parametre_Valide/R1] Fen_Principale › Mode administrateur : si PAS (HLitRecherchePremier(SYS_PARAMS_DEFINITIONS, FamilleClef, [sFamille, sClef])) → `Est_Parametre_Valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // - [Composant_Parametres/Parametre_Lit/R1] Fen_Principale › Paramètres : si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « La famille doit être compris entre 0 et 50 caractéres » est affiché
    // - [Composant_Parametres/Parametre_Lit/R2] Fen_Principale › Paramètres : si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « La clé doit être compris entre 0 et 50 caractéres » est affiché
    // - [Composant_Parametres/Parametre_Lit/R3] Fen_Principale › Paramètres : si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // - [Composant_Parametres/Est_Parametre_Valide/R1] Fen_Principale › Paramètres : si PAS (HLitRecherchePremier(SYS_PARAMS_DEFINITIONS, FamilleClef, [sFamille, sClef])) → `Est_Parametre_Valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // - [Composant_Parametres/Parametre_Ecrit/R1] Fen_Principale › Paramètres : si taille(sFamille) = 0 OU taille(sFamille) > 50 → le message « Famille : [sFamille] Clé : [sClef] La famille doit être compris entre 0 et 50 caractéres » est affiché
    // - [Composant_Parametres/Parametre_Ecrit/R2] Fen_Principale › Paramètres : si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « Famille : [sFamille] Clé : [sClef] La clé doit être compris entre 0 et 50 caractéres » est affiché
    // - [Composant_Parametres/Parametre_Ecrit/R3] Fen_Principale › Paramètres : si Taille(sValeur) > 255 → le message « Famille : [sFamille] Clé : [sClef] Valeur : [sValeur] La valeur doit être comprise entre 0 et 255 caractéres » est affiché
    // - [Composant_Parametres/Parametre_Ecrit/R4] Fen_Principale › Paramètres : si bRetour ET PAS Est_Parametre_Valide(sFamille, sClef) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // - [Composant_Parametres/Parametre_Ecrit/R5] Fen_Principale › Paramètres : si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "B" ET sValeur <> "0" ET sValeur <> "1" → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] doit être un booléen (0,1) » est affiché
    // - [Composant_Parametres/Parametre_Ecrit/R6] Fen_Principale › Paramètres : si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "N" ET PAS EstNumérique(sValeur) → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] doit être numérique » est affiché
    // - [Composant_Parametres/Parametre_Ecrit/R7] Fen_Principale › Paramètres : si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "N" ET NombreDecimale > SYS_PARAMS_DEFINITIONS.Nombre_Decimale → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme nombre de décimale(s) : [SYS_PARAMS_DEFINITIONS.Nombre_Decimale] » est affiché
    // - [Composant_Parametres/Parametre_Ecrit/R8] Fen_Principale › Paramètres : si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "N" ET SYS_PARAMS_DEFINITIONS.Borne_Min <> "" ET val(sValeur) < val(SYS_PARAMS_DEFINITIONS.Borne_Min) → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne minimum : [SYS_PARAMS_DEFINITIONS.Borne_Min] » est affiché
    // - [Composant_Parametres/Parametre_Ecrit/R9] Fen_Principale › Paramètres : si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "N" ET SYS_PARAMS_DEFINITIONS.Borne_Max <> "" ET val(sValeur) > val(SYS_PARAMS_DEFINITIONS.Borne_Max) → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne maximum : [SYS_PARAMS_DEFINITIONS.Borne_Max] » est affiché
    // - [Composant_Parametres/Parametre_Ecrit/R10] Fen_Principale › Paramètres : si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "D" ET PAS DateValide(sValeur) ET sValeur <> "" → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] doit être une date » est affiché
    // - [Composant_Parametres/Parametre_Ecrit/R11] Fen_Principale › Paramètres : si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "D" ET SYS_PARAMS_DEFINITIONS.Borne_Min <> "" ET val(sValeur) < val(SYS_PARAMS_DEFINITIONS.Borne_Min) → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne minimum : [DateVersChaîne(SYS_PARAMS_DEFINITIONS.Borne_Min)] » est affiché
    // - [Composant_Parametres/Parametre_Ecrit/R12] Fen_Principale › Paramètres : si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "D" ET SYS_PARAMS_DEFINITIONS.Borne_Max <> "" ET val(sValeur) > val(SYS_PARAMS_DEFINITIONS.Borne_Max) → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne maximum : [DateVersChaîne(SYS_PARAMS_DEFINITIONS.Borne_Max)] » est affiché
    // - [Fiche_JournalDeBord/Valider/R1] Fiche_JournalDeBord › Valider : si bCreation ET Libelle_Action = "" → le message « Action obligatoire » est affiché
    // - [SQLInterface/HAJOUTE/R2] Fiche_JournalDeBord › Valider : si :nModeSourceDeDonnees <> hModifieFichier → le message « SQLInterface Source de données [:sAlias] ouverte en lecture seule ! Modification d'enregistrement annulée ! » est affiché
    // - [Fen_RepartitionCaveGroupement/RAD_VALIDE/R1] Fen_RepartitionCaveGroupement › Valider : si PAS FeuxTricolores.Controle_Feux(Vrai, Faux) → le traitement est interrompu
    // - [Fen_RepartitionCaveGroupement/RAD_VALIDE/R2] Fen_RepartitionCaveGroupement › Valider : si Dialogue("Confirmez-Vous la génération des répartitions des Groupement(s)/Cave(s) sélectionnées ?") = 2 → le message « Confirmez-Vous la génération des répartitions des Groupement(s)/Cave(s) sélectionnées ? » est affiché
    // - [Fen_RepartitionCaveGroupement/RAD_VALIDE/R3] Fen_RepartitionCaveGroupement › Valider : si HErreurBlocage() = Vrai ET OuiNon("Le verrouillage des apports a échoué", "Un autre poste doit être en train de travailler sur les apports", "Voulez vous réessayer?") <> Oui → le message « Le verrouillage des apports a échoué Un autre poste doit être en train de travailler sur les apports Voulez vous réessayer? » est affiché
    // - [Fen_RepartitionCaveGroupement/RAD_VALIDE/R4] Fen_RepartitionCaveGroupement › Valider : si MonGroupe:bSel ET Verifier_Groupe_Sans_FrAgri(MonGroupe, monRejetRepartition, nNiveauRejet) ET PAS Procedures_Globales_ClientX.ZRechercheAvecBlocage(APPORTS..Nom, APPORTS.IDAPPORTS..Nom, nIdApport) → le message « Répartition Cave/Groupement Opération annulée » est affiché
    // - [Composant_Parametres/Parametre_Lit/R1] Fen_RepartitionCaveGroupement › Valider : si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « La famille doit être compris entre 0 et 50 caractéres » est affiché
    // - [Composant_Parametres/Parametre_Lit/R2] Fen_RepartitionCaveGroupement › Valider : si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « La clé doit être compris entre 0 et 50 caractéres » est affiché
    // - [Composant_Parametres/Parametre_Lit/R3] Fen_RepartitionCaveGroupement › Valider : si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // - [Composant_Parametres/Est_Parametre_Valide/R1] Fen_RepartitionCaveGroupement › Valider : si PAS (HLitRecherchePremier(SYS_PARAMS_DEFINITIONS, FamilleClef, [sFamille, sClef])) → `Est_Parametre_Valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // - [Procedures_Globales_ClientX/ZRechercheAvecBlocage/R1] Fen_RepartitionCaveGroupement › Valider : si PAS HLitRecherchePremier(sFichierHFSQL, sRubriqueID, nIdRecherche) → `ZRechercheAvecBlocage` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // - [Procedures_Globales_ClientX/ZRechercheAvecBlocage/R1] Fen_RepartitionCaveGroupement › Valider : si PAS HLitRecherchePremier(sFichierHFSQL, sRubriqueID, nIdRecherche) → `Procedures_Globales_ClientX.ZRechercheAvecBlocage` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // - [Surcharge_WL/HEnregistre/R1] Fen_RepartitionCaveGroupement › Valider : si HFichierExiste(Fichier) ET PAS WL.Henregistre(Fichier) → le message « [22] » est affiché
    // - [clREJETSIMPORTS/RejetFin/R1] Fen_RepartitionCaveGroupement › Valider : si TableauOccurrence(:ttabelements) > 0 → `monRejetRepartition:RejetFin` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<JournalDeBord>): Promise<JournalDeBord> {
    // Règles d'origine relevées sur les écrans (à réécrire ici) :
    // - [Fiche_JournalDeBord/Valider/R1] Fiche_JournalDeBord › Valider : si bCreation ET Libelle_Action = "" → le message « Action obligatoire » est affiché
    // - [SQLInterface/HAJOUTE/R2] Fiche_JournalDeBord › Valider : si :nModeSourceDeDonnees <> hModifieFichier → le message « SQLInterface Source de données [:sAlias] ouverte en lecture seule ! Modification d'enregistrement annulée ! » est affiché
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `JOURNAL_DE_BORD ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    // Règles d'origine relevées sur les écrans (à réécrire ici) :
    // - [Gestion_Niveau_Securite/Demande_Autorisation/R1] Fen_Principale › Purger le journal de bord : si Saisie(<§?150EB3FC0190A5FD§>, sMotDePasse, sQuestion) = 1 ET SansEspace(sMotDePasse) <> "" ET PAS (nNiveauAccorde > 0 ET nNiveauAccorde <= nNiveauDemande) → le message « Accès protégé niveau [nNiveauDemande] refusé. » est affiché
    // - [Ecrans/Affiche_Menu_Par_Module/R1] Fen_Principale › Purger le journal de bord : si nID_Module < 0 OU nID_Module > 5 → le message « N° de module [nID_Module] incorrect dans fonction WCP2_Ecran:Affiche_Menu_Par_Module » est affiché
    // - [Gestion_Granit/Ouvrir_Application/R1] Fen_Principale › Purger le journal de bord : si Gestion_Granit.bGranitActif ET PAS CMP_Securite.S__OuvrirUneApplication(LaRaisonSociale, CodeApplication, NumeroDeVersion, DateVersion) → le message « Abandon du programme [CMP_Securite.S__RaisonEchec()] » est affiché
    // - [Gestion_Granit/Ouvrir_Application/R2] Fen_Principale › Purger le journal de bord : si Gestion_Granit.bGranitActif ET PAS CMP_Securite.S__UserLogin() → le message « Le nombre de poste connecté dépasse le nombre de poste autorisé par votre licence » est affiché
    // - [clSelection/Selectionner/R1] Fen_Principale › Purger le journal de bord : si PAS (Ouvre(FEN_selection, objet, bConstruitListe, bCompteNombre, bFocusPremierChamp)) → `maSelection:Selectionner` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `JOURNAL_DE_BORD ${id} introuvable`);
  }
}
