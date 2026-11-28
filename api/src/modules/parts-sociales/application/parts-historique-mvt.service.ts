import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { PartsHistoriqueMvt } from '../domain/parts-historique-mvt';
import { PartsHistoriqueMvtRepository } from './ports/parts-historique-mvt.repository';

/**
 * Cas d'usage de la ressource PARTS_HISTORIQUE_MVT. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class PartsHistoriqueMvtService {
  constructor(private readonly repository: PartsHistoriqueMvtRepository) {}

  list(): Promise<PartsHistoriqueMvt[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<PartsHistoriqueMvt> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `PARTS_HISTORIQUE_MVT ${id} introuvable`);
    return row;
  }

  create(input: Partial<PartsHistoriqueMvt>): Promise<PartsHistoriqueMvt> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<PartsHistoriqueMvt>): Promise<PartsHistoriqueMvt> {
    // Règles d'origine relevées sur les écrans (à réécrire ici) :
    // - [Gestion_Parts_Sociales/Arrete_Parts_Sociales/R1] Fen_Principale › bouton « Utilitaires parts » › Arrêté des parts sociales : si Dialogue("Confirmez-vous l'arrêté des mouvements de parts sociales en date du : %1 ?", DateVersChaîne(dDate, "JJ/MM/AAAA") + " (" + DateVersChaîne(dDate, "Jjjj JJ Mmmm AAAA") + ")") = 2 → le message « Confirmez-vous l'arrêté des mouvements de parts sociales en date du : [DateVersChaîne(dDate, "JJ/MM/AAAA") + " (" + DateVersChaîne(dDate, "Jjjj JJ Mmmm AAAA") + ")"] ? » est affiché
    // - [Gestion_Parts_Sociales/Arrete_Parts_Sociales/R2] Fen_Principale › bouton « Utilitaires parts » › Arrêté des parts sociales : si sDateDernierArrete >= dDate ET OuiNon(Non, "Le dernier arrété des parts en date du : " + DateVersChaîne(sDateDernierArrete) + " est postérieur à la date selectionnée.", "Confirmez-vous l'arrété des parts au " + DateVersChaîne(dDate)) = Faux → le message « Le dernier arrété des parts en date du : [DateVersChaîne(sDateDernierArrete)] est postérieur à la date selectionnée. Confirmez-vous l'arrété des parts au [DateVersChaîne(dDate)] » est affiché
    // - [Ecrans/Affiche_Menu_Par_Module/R1] Fen_Principale › bouton « Utilitaires parts » › Arrêté des parts sociales : si nID_Module < 0 OU nID_Module > 5 → le message « N° de module [nID_Module] incorrect dans fonction WCP2_Ecran:Affiche_Menu_Par_Module » est affiché
    // - [Gestion_Granit/Ouvrir_Application/R1] Fen_Principale › bouton « Utilitaires parts » › Arrêté des parts sociales : si Gestion_Granit.bGranitActif ET PAS CMP_Securite.S__OuvrirUneApplication(LaRaisonSociale, CodeApplication, NumeroDeVersion, DateVersion) → le message « Abandon du programme [CMP_Securite.S__RaisonEchec()] » est affiché
    // - [Gestion_Granit/Ouvrir_Application/R2] Fen_Principale › bouton « Utilitaires parts » › Arrêté des parts sociales : si Gestion_Granit.bGranitActif ET PAS CMP_Securite.S__UserLogin() → le message « Le nombre de poste connecté dépasse le nombre de poste autorisé par votre licence » est affiché
    // - [clSelection/Selectionner/R1] Fen_Principale › bouton « Utilitaires parts » › Arrêté des parts sociales : si PAS (Ouvre(FEN_selection, objet, bConstruitListe, bCompteNombre, bFocusPremierChamp)) → `maSelection:Selectionner` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // - [Composant_Parametres/Parametre_Lit/R1] Fen_Principale › bouton « Utilitaires parts » › Arrêté des parts sociales : si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « La famille doit être compris entre 0 et 50 caractéres » est affiché
    // - [Composant_Parametres/Parametre_Lit/R2] Fen_Principale › bouton « Utilitaires parts » › Arrêté des parts sociales : si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « La clé doit être compris entre 0 et 50 caractéres » est affiché
    // - [Composant_Parametres/Parametre_Lit/R3] Fen_Principale › bouton « Utilitaires parts » › Arrêté des parts sociales : si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // - [Composant_Parametres/Est_Parametre_Valide/R1] Fen_Principale › bouton « Utilitaires parts » › Arrêté des parts sociales : si PAS (HLitRecherchePremier(SYS_PARAMS_DEFINITIONS, FamilleClef, [sFamille, sClef])) → `Est_Parametre_Valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // - [Composant_Parametres/Parametre_Ecrit/R1] Fen_Principale › bouton « Utilitaires parts » › Arrêté des parts sociales : si taille(sFamille) = 0 OU taille(sFamille) > 50 → le message « Famille : [sFamille] Clé : [sClef] La famille doit être compris entre 0 et 50 caractéres » est affiché
    // - [Composant_Parametres/Parametre_Ecrit/R2] Fen_Principale › bouton « Utilitaires parts » › Arrêté des parts sociales : si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « Famille : [sFamille] Clé : [sClef] La clé doit être compris entre 0 et 50 caractéres » est affiché
    // - [Composant_Parametres/Parametre_Ecrit/R3] Fen_Principale › bouton « Utilitaires parts » › Arrêté des parts sociales : si Taille(sValeur) > 255 → le message « Famille : [sFamille] Clé : [sClef] Valeur : [sValeur] La valeur doit être comprise entre 0 et 255 caractéres » est affiché
    // - [Composant_Parametres/Parametre_Ecrit/R4] Fen_Principale › bouton « Utilitaires parts » › Arrêté des parts sociales : si bRetour ET PAS Est_Parametre_Valide(sFamille, sClef) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // - [Composant_Parametres/Parametre_Ecrit/R5] Fen_Principale › bouton « Utilitaires parts » › Arrêté des parts sociales : si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "B" ET sValeur <> "0" ET sValeur <> "1" → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] doit être un booléen (0,1) » est affiché
    // - [Composant_Parametres/Parametre_Ecrit/R6] Fen_Principale › bouton « Utilitaires parts » › Arrêté des parts sociales : si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "N" ET PAS EstNumérique(sValeur) → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] doit être numérique » est affiché
    // - [Composant_Parametres/Parametre_Ecrit/R7] Fen_Principale › bouton « Utilitaires parts » › Arrêté des parts sociales : si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "N" ET NombreDecimale > SYS_PARAMS_DEFINITIONS.Nombre_Decimale → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme nombre de décimale(s) : [SYS_PARAMS_DEFINITIONS.Nombre_Decimale] » est affiché
    // - [Composant_Parametres/Parametre_Ecrit/R8] Fen_Principale › bouton « Utilitaires parts » › Arrêté des parts sociales : si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "N" ET SYS_PARAMS_DEFINITIONS.Borne_Min <> "" ET val(sValeur) < val(SYS_PARAMS_DEFINITIONS.Borne_Min) → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne minimum : [SYS_PARAMS_DEFINITIONS.Borne_Min] » est affiché
    // - [Composant_Parametres/Parametre_Ecrit/R9] Fen_Principale › bouton « Utilitaires parts » › Arrêté des parts sociales : si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "N" ET SYS_PARAMS_DEFINITIONS.Borne_Max <> "" ET val(sValeur) > val(SYS_PARAMS_DEFINITIONS.Borne_Max) → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne maximum : [SYS_PARAMS_DEFINITIONS.Borne_Max] » est affiché
    // - [Composant_Parametres/Parametre_Ecrit/R10] Fen_Principale › bouton « Utilitaires parts » › Arrêté des parts sociales : si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "D" ET PAS DateValide(sValeur) ET sValeur <> "" → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] doit être une date » est affiché
    // - [Composant_Parametres/Parametre_Ecrit/R11] Fen_Principale › bouton « Utilitaires parts » › Arrêté des parts sociales : si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "D" ET SYS_PARAMS_DEFINITIONS.Borne_Min <> "" ET val(sValeur) < val(SYS_PARAMS_DEFINITIONS.Borne_Min) → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne minimum : [DateVersChaîne(SYS_PARAMS_DEFINITIONS.Borne_Min)] » est affiché
    // - [Composant_Parametres/Parametre_Ecrit/R12] Fen_Principale › bouton « Utilitaires parts » › Arrêté des parts sociales : si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "D" ET SYS_PARAMS_DEFINITIONS.Borne_Max <> "" ET val(sValeur) > val(SYS_PARAMS_DEFINITIONS.Borne_Max) → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne maximum : [DateVersChaîne(SYS_PARAMS_DEFINITIONS.Borne_Max)] » est affiché
    // - [Gestion_Niveau_Securite/Demande_Autorisation/R1] Fiche_PARTS_HISTORIQUE_MVT › Dévalider : si Saisie(<§?150EB3FC0190A5FD§>, sMotDePasse, sQuestion) = 1 ET SansEspace(sMotDePasse) <> "" ET PAS (nNiveauAccorde > 0 ET nNiveauAccorde <= nNiveauDemande) → le message « Accès protégé niveau [nNiveauDemande] refusé. » est affiché
    // - [BDD/Bloque_Enregistrement/R1] Fiche_PARTS_HISTORIQUE_MVT › Dévalider : si HNumEnr(sTable) > 0 ET HErreurBlocage() ET PAS (bBlocageObligatoire) → `Bloque_Enregistrement` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // - [BDD/Bloque_Enregistrement/R2] Fiche_PARTS_HISTORIQUE_MVT › Dévalider : si HNumEnr(sTable) > 0 ET PAS (HEtat() = hEtatActif) → `Bloque_Enregistrement` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // - [CWDManipFic/bLitEnrEnCours/R1] Fiche_PARTS_HISTORIQUE_MVT › Dévalider : si :m_nNumEnr = 0 ET :m_nNumContexte = 0 → `:m_clFic:bLitEnrEnCours` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // - [CWDManipFic/bLitEnrEnCours/R2] Fiche_PARTS_HISTORIQUE_MVT › Dévalider : si :m_nNumEnr = hNumEnrInvalide → `:m_clFic:bLitEnrEnCours` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // - [CWDManipFic/bLitEnrEnCours/R3] Fiche_PARTS_HISTORIQUE_MVT › Dévalider : si {:m_sNomFichier, indfichier}..Type = hFichierNormal ET :m_nNumEnr = 0 → `:m_clFic:bLitEnrEnCours` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // - [CWDManipFic/bLitEnrEnCours/R4] Fiche_PARTS_HISTORIQUE_MVT › Dévalider : si PAS ({:m_sNomFichier, indfichier}..Type = hFichierNormal) ET :m_nNumContexte = 0 → `:m_clFic:bLitEnrEnCours` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `PARTS_HISTORIQUE_MVT ${id} introuvable`);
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
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `PARTS_HISTORIQUE_MVT ${id} introuvable`);
  }
}
