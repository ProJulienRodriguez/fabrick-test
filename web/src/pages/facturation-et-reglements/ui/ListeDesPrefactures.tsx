import { useEffect, useState } from 'react';
import { sysParamsValeursGateway } from '../../../entities/sys-params-valeurs';
import { societeGateway } from '../../../entities/societe';
import { sysParamsDefinitionsGateway } from '../../../entities/sys-params-definitions';
import { useGateway } from '../../../shared/di';
import { fermer, navigate, ouvrir } from '../../../shared/router';

/**
 * Écran d'origine Table_PREFACTURES_ENTETES (« Liste des préfactures »), lot L8 — Facturation et règlements.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function ListeDesPrefactures() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');
  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));
  const sysParamsValeurs = useGateway(sysParamsValeursGateway);
  const societe = useGateway(societeGateway);
  const sysParamsDefinitions = useGateway(sysParamsDefinitionsGateway);
  // Lignes lues à l'ouverture, par chemin d'API.
  const [lists, setLists] = useState<Record<string, Array<Record<string, unknown>>>>({});

  useEffect(() => {
    const sources: Array<[string, () => Promise<unknown[]>]> = [["/sys_params_valeurs", () => sysParamsValeurs.list()], ["/societe", () => societe.list()], ["/sys_params_definitions", () => sysParamsDefinitions.list()]];
    for (const [path, load] of sources) {
      load()
        .then((found) => setLists((current) => ({ ...current, [path]: found as Array<Record<string, unknown>> })))
        .catch((cause: Error) => setMessage(cause.message));
    }
  }, []);

  async function editionDeLaListe() {
    // À reprendre : appel Imprimer
    setMessage("« bouton « Imprimer (Ctrl+P) » › Edition de la liste » : à réaliser.");
  }

  async function editionDesPrefactures() {
    // Règle d'origine : [Etats/Lance_Edition/R1] si PAS (sReference = "EN_OP_001") ET PAS (sReference = "EN_OP_002") ET PAS (sReference = "EN_OP_003") ET PAS (sReference = "PD_OP_001") ET PAS (sReference = "PD_OP_002") ET PAS (sReference = "PD_OP_003") ET PAS (sReference = "PD_OP_004") ET PAS (sReference = "PD_OP_005") ET PAS (sReference = "SO_OP_001") ET PAS (sReference = "SO_OP_002") ET PAS (sReference = "SO_OP_003") ET PAS (sReference = "AP-TR-001") ET bApercu ET maSelection_etat:sSelectionSQLTotale <> "" ET maSelection_etat:bEtatFichier ET HFiltre(maSelection_etat:sTable, maSelection_etat:sSelectionSQLTotale) = "" → le message « [HErreur] » est affiché
    // Règle d'origine : [Etats/Controle_edition_valide/R1] si (sReference = "AP_LC_005" OU sReference = "FA_IF_001" OU sReference = "FA_IF_002") ET Apports_Procedures.Apports_GP_Caves_nonRepartis(maGestionFeux) > 0 → `Controle_edition_valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Etats/Remplir_Selection_Impression/R1] si PAS (bOk) → le message « Référence : [sReference] inconnue ! » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R1] si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « La famille doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R2] si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « La clé doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R3] si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // Règle d'origine : [Etats/Remplir_Selection_Impression_Parts_Sociales/R1] si PAS (sReference = "PA-EC-01" OU sReference = "PA-EC-02" OU sReference = "PA-EC-03") ET PAS (sReference = "PA-EC-04") ET PAS (sReference = "PA-AG-01") ET PAS (sReference = "PA-AG-02") ET PAS (sReference = "PA_EC_05") → `Remplir_Selection_Impression_Parts_Sociales` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Etats/Remplir_Selection_Impression_Apporteurs/R1] si PAS (sReference = "AP_LC_001" OU sReference = "AP_LC_002" OU sReference = "AP_LC_003" OU sReference = "AP_LC_004" OU sReference = "AP_LC_005") ET PAS (sReference = "AP_FA_001") ET PAS (sReference = "AP_CO_001" OU sReference = "AP_CO_002" OU sReference = "AP_CO_004") ET PAS (sReference = "AP_CO_003") → `Remplir_Selection_Impression_Apporteurs` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Etats/Remplir_Selection_Impression_Apports/R1] si PAS (sReference = "AM_EC_001") ET PAS (sReference = "AM_EC_002") ET PAS (sReference = "AM_EC_003") ET PAS (sReference = "AM_JL_001" OU sReference = "AM_JL_002" OU sReference = "AM_JL_003" OU sReference = "AM_JL_004") ET PAS (sReference = "AM_JL_005") ET PAS (sReference = "AM_RP_001") ET PAS (sReference = "AM_CO_001") → `Remplir_Selection_Impression_Apports` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Etats/Remplir_Selection_Impression_Compta/R1] si PAS (sReference = "CO-FA-01" OU sReference = "CO-FA-02" OU sReference = "CO-FA-03") ET PAS (sReference = "CO-FA-04") ET PAS (sReference = "CO-FA-05") → `Remplir_Selection_Impression_Compta` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Etats/Remplir_Selection_Impression_Virements/R1] si PAS (sReference = "VI_EC_01" OU sReference = "VI_EC_01_DIRECT") ET PAS (sReference = "VI_EC_04" OU sReference = "VI_EC_04_DIRECT") ET PAS (sReference = "VI_EC_02" OU sReference = "VI_EC_02_DIRECT") ET PAS (sReference = "VI_EC_03" OU sReference = "VI_EC_03_DIRECT") ET PAS (sReference = "VI_EC_05" OU sReference = "VI_EC_05_DIRECT") → `Remplir_Selection_Impression_Virements` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Etats/Remplir_Selection_Impression_FranceAgrimer/R1] si PAS (sReference = "FA_IF_001") ET PAS (sReference = "FA_IF_002") ET PAS (sReference = "FA_PV_001") ET PAS (sReference = "FA_PV_002") ET PAS (sReference = "FA_PV_003") ET PAS (sReference = "FA_AU_001") ET PAS (sReference = "FA_AU_002") ET PAS (sReference = "FA_AU_003") ET PAS (sReference = "FA_LC_001") → `Remplir_Selection_Impression_FranceAgrimer` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Etats/Remplir_Selection_Impression_Produits/R1] si PAS (sReference = "PD_RG_001" OU sReference = "PD_RG_002") → `Remplir_Selection_Impression_Produits` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Etats/Controle_MDP_Utilisateur_RGPD/R1] si Variables.bRGP_ACTIF _ET_ Composant_RGPD.Renvoi_Protection_Active(sValEdition) ET PAS Composant_RGPD.Demande_Saisie_MDP_Utilisateur(SOCIETE.Raison_sociale, sMDP_ADMIN_Crypte) → le message « Mot de passe RGPD incorrect » est affiché
    // Règle d'origine : [clSelection/Selectionner/R1] si PAS (Ouvre(FEN_selection, objet, bConstruitListe, bCompteNombre, bFocusPremierChamp)) → `maSelection_etat:Selectionner` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Etats/Lance_Edition_CasParticulier_ApresSelection/R1] si sReference = "CO-FA-02" ET HNbEnr(Req_PREFACTURES_ENTETES) > 0 ET Dialogue("Confirmez-vous le passage de %1 préfactures en factures ? Total H.T= %2 € Total T.V.A= %3 € Total T.T.C= %4 €", nTotal, NumériqueVersChaîne(mTotal_HT, ",2fS"), NumériqueVersChaîne(mTotal_TVA, ",2fS"), NumériqueVersChaîne(mTotal_TTC, ",2fS")) = 2 → le message « Confirmez-vous le passage de [nTotal] préfactures en factures ? Total H.T= [NumériqueVersChaîne(mTotal_HT, ",2fS")] € Total T.V.A= [NumériqueVersChaîne(mTotal_TVA, ",2fS")] € Total T.T.C= [NumériqueVersChaîne(mTotal_TTC, ",2fS")] € » est affiché
    // Règle d'origine : [Etats/Lance_Edition_CasParticulier_ApresSelection/R2] si sReference = "CO-FA-02" ET HNbEnr(Req_PREFACTURES_ENTETES) > 0 ET PAS tabCl_Prefacture_Entete[nIndex]:maGestionFeux:Controle_Feux(Vrai) ET tabCl_Prefacture_Entete[nIndex]:maGestionFeux:tabElements[nCompteur]:nNiveau = 2 → le message « Préfacture N ° [tabCl_Prefacture_Entete[nIndex]:NUM_PREFACTURE] [tabCl_Prefacture_Entete[nIndex]:maGestionFeux:tabElements[nCompteur]:sMessage] » est affiché
    // Règle d'origine : [Etats/Lance_Edition_CasParticulier_ApresSelection/R3] si sReference = "CO-FA-02" ET HNbEnr(Req_PREFACTURES_ENTETES) > 0 ET tabCl_Prefacture_Entete[nIndex]:maGestionFeux:Controle_Feux(Vrai) ET tabCl_Prefacture_Entete[nIndex]:Est_Facture() → le message « Préfacture N ° [tabCl_Prefacture_Entete[nIndex]:NUM_PREFACTURE] déjà facturée » est affiché
    // Règle d'origine : [Etats/Lance_Edition_CasParticulier_ApresSelection/R4] si sReference = "CO-FA-02" ET HNbEnr(Req_PREFACTURES_ENTETES) > 0 ET PAS (MonRejet:Get_Nombre_Rejets() = 0) → le message « Présence d'anomalie(s) dans les préfacture(s) sélectionnée(s). Traitement annulé. » est affiché
    // Règle d'origine : [Etats/Lance_Edition_CasParticulier_ApresSelection/R5] si sReference = "CO-FA-02" ET PAS (HNbEnr(Req_PREFACTURES_ENTETES) > 0) → le message « Aucune Préfacture ne correspond à la sélection » est affiché
    // Règle d'origine : [clREJETSIMPORTS/RejetFin/R1] si TableauOccurrence(:ttabelements) > 0 → `MonRejet:RejetFin` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [clSelection/Get_ValeurChoixMultiple/R1] si PAS (TableauCherche(:tChoixMultiple, tcLinéaire, "sNom", sNom) > 0) → `maSelection_etat:Get_ValeurChoixMultiple` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Composant_Parametres/Parametre_Ecrit/R1] si taille(sFamille) = 0 OU taille(sFamille) > 50 → le message « Famille : [sFamille] Clé : [sClef] La famille doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Ecrit/R2] si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « Famille : [sFamille] Clé : [sClef] La clé doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Ecrit/R3] si Taille(sValeur) > 255 → le message « Famille : [sFamille] Clé : [sClef] Valeur : [sValeur] La valeur doit être comprise entre 0 et 255 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Ecrit/R4] si bRetour ET PAS Est_Parametre_Valide(sFamille, sClef) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Ecrit/R5] si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "B" ET sValeur <> "0" ET sValeur <> "1" → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] doit être un booléen (0,1) » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Ecrit/R6] si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "N" ET PAS EstNumérique(sValeur) → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] doit être numérique » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Ecrit/R7] si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "N" ET NombreDecimale > SYS_PARAMS_DEFINITIONS.Nombre_Decimale → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme nombre de décimale(s) : [SYS_PARAMS_DEFINITIONS.Nombre_Decimale] » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Ecrit/R8] si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "N" ET SYS_PARAMS_DEFINITIONS.Borne_Min <> "" ET val(sValeur) < val(SYS_PARAMS_DEFINITIONS.Borne_Min) → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne minimum : [SYS_PARAMS_DEFINITIONS.Borne_Min] » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Ecrit/R9] si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "N" ET SYS_PARAMS_DEFINITIONS.Borne_Max <> "" ET val(sValeur) > val(SYS_PARAMS_DEFINITIONS.Borne_Max) → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne maximum : [SYS_PARAMS_DEFINITIONS.Borne_Max] » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Ecrit/R10] si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "D" ET PAS DateValide(sValeur) ET sValeur <> "" → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] doit être une date » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Ecrit/R11] si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "D" ET SYS_PARAMS_DEFINITIONS.Borne_Min <> "" ET val(sValeur) < val(SYS_PARAMS_DEFINITIONS.Borne_Min) → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne minimum : [DateVersChaîne(SYS_PARAMS_DEFINITIONS.Borne_Min)] » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Ecrit/R12] si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "D" ET SYS_PARAMS_DEFINITIONS.Borne_Max <> "" ET val(sValeur) > val(SYS_PARAMS_DEFINITIONS.Borne_Max) → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne maximum : [DateVersChaîne(SYS_PARAMS_DEFINITIONS.Borne_Max)] » est affiché
    // Règle d'origine : [Utilitaires/Verifications_Adresse_Email/R2] si PAS (fic_VerifAdresses_Email:Get_Valeur_Rubrique(sChampEmailLocal) ~~ "") _ET_ EmailVérifieAdresse(sValeurAVerifier) <> emailAdresseValide ET nTypeSortie = 2 → le message « [sLibelle] E-Mail : [sValeurAVerifier] » est affiché
    // Règle d'origine : [Etats/Lance_Edition_Individuelle_PDF/R1] si SelectionRecue:Est_Envoie_Email() ET fRépertoireExiste(sRepertoire) ET PAS fRepSupprime(sRepertoire, frRécursif) → le message « Le répertoire : [sRepertoire] est en cours d'utilisation. génération annulée » est affiché
    // Règle d'origine : [Etats/Lance_Edition_Individuelle_PDF/R2] si SelectionRecue:Est_Envoie_Email() ET sRepertoire <> "" ET PAS fRepCrée(sRepertoire) → le message « [sModule] Création du répertoire : [sRepertoire] échouée ! [ErreurInfo(errMessage)] » est affiché
    // Règle d'origine : [Etats/Lance_Edition_Individuelle_PDF/R3] si Composant_Parametres.Parametre_Lit("Dossier[Préférences]", "GenPDFAussiPourSansMail") ET fRépertoireExiste(sRepertoire + "_SM") ET PAS fRepSupprime(sRepertoire + "_SM", frRécursif) → le message « Le répertoire : [sRepertoire]_SM est en cours d'utilisation. génération annulée » est affiché
    // Règle d'origine : [Etats/Lance_Edition_Individuelle_PDF/R4] si Composant_Parametres.Parametre_Lit("Dossier[Préférences]", "GenPDFAussiPourSansMail") ET sRepertoire <> "" ET PAS fRepCrée(sRepertoire + "_SM") → le message « [sModule] Création du répertoire : [sRepertoire]_SM échouée ! [ErreurInfo(errMessage)] » est affiché
    // Règle d'origine : [Etats/Traite_EditionIndividuellePDF/R1] si nTotalListe > 0 ET sTableMail DANS APPORTEURS..Nom ET SelectionRecue:Est_Envoie_Email() ET PAS (fOuvre(ComplèteRep(sRepertoireLocal) + "Detail_Mailing.txt", foLectureEcriture + foCréation) <> -1) → le message « [sModule] Création du fichier détail de mailing échoué [ErreurInfo(errMessage)] » est affiché
    // Règle d'origine : [Etats/Traite_EditionIndividuellePDF/R2] si nTotalListe > 0 ET SelectionRecue:bEtatFichier ET HFiltre(SelectionRecue:sTable, sFiltreIndividuel) = "" → le message « [HErreur] » est affiché
    // Règle d'origine : [Ecrans/MDIFenetre_En_Cours/R1] si sAlias = "" → `MDIFenetre_En_Cours` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : modification EMAILING_ENTETE (ligne ou valeurs à déterminer)
    // À reprendre : modification SYS_PARAMS_VALEURS (ligne ou valeurs à déterminer)
    // À reprendre : création SYS_PARAMS_VALEURS (ligne ou valeurs à déterminer)
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue Info
    // À reprendre : dialogue Dialogue
    // À reprendre : dialogue info
    // À reprendre : dialogue avertissement
    // À reprendre : dialogue erreur
    // À reprendre : dialogue Avertissement
    // À reprendre : appel Lance_Edition_des_Prefactures
    navigate("detail-des-messages");
  }

  async function editionDesFactures() {
    // Règle d'origine : [Etats/Lance_Edition/R1] si PAS (sReference = "EN_OP_001") ET PAS (sReference = "EN_OP_002") ET PAS (sReference = "EN_OP_003") ET PAS (sReference = "PD_OP_001") ET PAS (sReference = "PD_OP_002") ET PAS (sReference = "PD_OP_003") ET PAS (sReference = "PD_OP_004") ET PAS (sReference = "PD_OP_005") ET PAS (sReference = "SO_OP_001") ET PAS (sReference = "SO_OP_002") ET PAS (sReference = "SO_OP_003") ET PAS (sReference = "AP-TR-001") ET bApercu ET maSelection_etat:sSelectionSQLTotale <> "" ET maSelection_etat:bEtatFichier ET HFiltre(maSelection_etat:sTable, maSelection_etat:sSelectionSQLTotale) = "" → le message « [HErreur] » est affiché
    // Règle d'origine : [Etats/Controle_edition_valide/R1] si (sReference = "AP_LC_005" OU sReference = "FA_IF_001" OU sReference = "FA_IF_002") ET Apports_Procedures.Apports_GP_Caves_nonRepartis(maGestionFeux) > 0 → `Controle_edition_valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Etats/Remplir_Selection_Impression/R1] si PAS (bOk) → le message « Référence : [sReference] inconnue ! » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R1] si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « La famille doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R2] si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « La clé doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R3] si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // Règle d'origine : [Composant_Parametres/Est_Parametre_Valide/R1] si PAS (HLitRecherchePremier(SYS_PARAMS_DEFINITIONS, FamilleClef, [sFamille, sClef])) → `Est_Parametre_Valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Etats/Remplir_Selection_Impression_Parts_Sociales/R1] si PAS (sReference = "PA-EC-01" OU sReference = "PA-EC-02" OU sReference = "PA-EC-03") ET PAS (sReference = "PA-EC-04") ET PAS (sReference = "PA-AG-01") ET PAS (sReference = "PA-AG-02") ET PAS (sReference = "PA_EC_05") → `Remplir_Selection_Impression_Parts_Sociales` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Etats/Remplir_Selection_Impression_Apporteurs/R1] si PAS (sReference = "AP_LC_001" OU sReference = "AP_LC_002" OU sReference = "AP_LC_003" OU sReference = "AP_LC_004" OU sReference = "AP_LC_005") ET PAS (sReference = "AP_FA_001") ET PAS (sReference = "AP_CO_001" OU sReference = "AP_CO_002" OU sReference = "AP_CO_004") ET PAS (sReference = "AP_CO_003") → `Remplir_Selection_Impression_Apporteurs` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Etats/Remplir_Selection_Impression_Apports/R1] si PAS (sReference = "AM_EC_001") ET PAS (sReference = "AM_EC_002") ET PAS (sReference = "AM_EC_003") ET PAS (sReference = "AM_JL_001" OU sReference = "AM_JL_002" OU sReference = "AM_JL_003" OU sReference = "AM_JL_004") ET PAS (sReference = "AM_JL_005") ET PAS (sReference = "AM_RP_001") ET PAS (sReference = "AM_CO_001") → `Remplir_Selection_Impression_Apports` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [clSelection/Ajouter_ChoixMultiple/R1] si TableauCherche(:tChoixMultiple, tcLinéaire, "sNom", sNom) > 0 → `maSelectionRecue:Ajouter_ChoixMultiple` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Etats/Remplir_Selection_Impression_Compta/R1] si PAS (sReference = "CO-FA-01" OU sReference = "CO-FA-02" OU sReference = "CO-FA-03") ET PAS (sReference = "CO-FA-04") ET PAS (sReference = "CO-FA-05") → `Remplir_Selection_Impression_Compta` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Etats/Remplir_Selection_Impression_Virements/R1] si PAS (sReference = "VI_EC_01" OU sReference = "VI_EC_01_DIRECT") ET PAS (sReference = "VI_EC_04" OU sReference = "VI_EC_04_DIRECT") ET PAS (sReference = "VI_EC_02" OU sReference = "VI_EC_02_DIRECT") ET PAS (sReference = "VI_EC_03" OU sReference = "VI_EC_03_DIRECT") ET PAS (sReference = "VI_EC_05" OU sReference = "VI_EC_05_DIRECT") → `Remplir_Selection_Impression_Virements` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Etats/Remplir_Selection_Impression_FranceAgrimer/R1] si PAS (sReference = "FA_IF_001") ET PAS (sReference = "FA_IF_002") ET PAS (sReference = "FA_PV_001") ET PAS (sReference = "FA_PV_002") ET PAS (sReference = "FA_PV_003") ET PAS (sReference = "FA_AU_001") ET PAS (sReference = "FA_AU_002") ET PAS (sReference = "FA_AU_003") ET PAS (sReference = "FA_LC_001") → `Remplir_Selection_Impression_FranceAgrimer` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Etats/Remplir_Selection_Impression_Produits/R1] si PAS (sReference = "PD_RG_001" OU sReference = "PD_RG_002") → `Remplir_Selection_Impression_Produits` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Etats/Controle_MDP_Utilisateur_RGPD/R1] si Variables.bRGP_ACTIF _ET_ Composant_RGPD.Renvoi_Protection_Active(sValEdition) ET PAS Composant_RGPD.Demande_Saisie_MDP_Utilisateur(SOCIETE.Raison_sociale, sMDP_ADMIN_Crypte) → le message « Mot de passe RGPD incorrect » est affiché
    // Règle d'origine : [clSelection/Selectionner/R1] si PAS (Ouvre(FEN_selection, objet, bConstruitListe, bCompteNombre, bFocusPremierChamp)) → `maSelection_etat:Selectionner` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Etats/Lance_Edition_CasParticulier_ApresSelection/R1] si sReference = "CO-FA-02" ET HNbEnr(Req_PREFACTURES_ENTETES) > 0 ET Dialogue("Confirmez-vous le passage de %1 préfactures en factures ? Total H.T= %2 € Total T.V.A= %3 € Total T.T.C= %4 €", nTotal, NumériqueVersChaîne(mTotal_HT, ",2fS"), NumériqueVersChaîne(mTotal_TVA, ",2fS"), NumériqueVersChaîne(mTotal_TTC, ",2fS")) = 2 → le message « Confirmez-vous le passage de [nTotal] préfactures en factures ? Total H.T= [NumériqueVersChaîne(mTotal_HT, ",2fS")] € Total T.V.A= [NumériqueVersChaîne(mTotal_TVA, ",2fS")] € Total T.T.C= [NumériqueVersChaîne(mTotal_TTC, ",2fS")] € » est affiché
    // Règle d'origine : [Etats/Lance_Edition_CasParticulier_ApresSelection/R2] si sReference = "CO-FA-02" ET HNbEnr(Req_PREFACTURES_ENTETES) > 0 ET PAS tabCl_Prefacture_Entete[nIndex]:maGestionFeux:Controle_Feux(Vrai) ET tabCl_Prefacture_Entete[nIndex]:maGestionFeux:tabElements[nCompteur]:nNiveau = 2 → le message « Préfacture N ° [tabCl_Prefacture_Entete[nIndex]:NUM_PREFACTURE] [tabCl_Prefacture_Entete[nIndex]:maGestionFeux:tabElements[nCompteur]:sMessage] » est affiché
    // Règle d'origine : [Etats/Lance_Edition_CasParticulier_ApresSelection/R3] si sReference = "CO-FA-02" ET HNbEnr(Req_PREFACTURES_ENTETES) > 0 ET tabCl_Prefacture_Entete[nIndex]:maGestionFeux:Controle_Feux(Vrai) ET tabCl_Prefacture_Entete[nIndex]:Est_Facture() → le message « Préfacture N ° [tabCl_Prefacture_Entete[nIndex]:NUM_PREFACTURE] déjà facturée » est affiché
    // Règle d'origine : [Etats/Lance_Edition_CasParticulier_ApresSelection/R4] si sReference = "CO-FA-02" ET HNbEnr(Req_PREFACTURES_ENTETES) > 0 ET PAS (MonRejet:Get_Nombre_Rejets() = 0) → le message « Présence d'anomalie(s) dans les préfacture(s) sélectionnée(s). Traitement annulé. » est affiché
    // Règle d'origine : [Etats/Lance_Edition_CasParticulier_ApresSelection/R5] si sReference = "CO-FA-02" ET PAS (HNbEnr(Req_PREFACTURES_ENTETES) > 0) → le message « Aucune Préfacture ne correspond à la sélection » est affiché
    // Règle d'origine : [clREJETSIMPORTS/RejetFin/R1] si TableauOccurrence(:ttabelements) > 0 → `MonRejet:RejetFin` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [clSelection/Get_ValeurChoixMultiple/R1] si PAS (TableauCherche(:tChoixMultiple, tcLinéaire, "sNom", sNom) > 0) → `maSelection_etat:Get_ValeurChoixMultiple` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Composant_Parametres/Parametre_Ecrit/R1] si taille(sFamille) = 0 OU taille(sFamille) > 50 → le message « Famille : [sFamille] Clé : [sClef] La famille doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Ecrit/R2] si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « Famille : [sFamille] Clé : [sClef] La clé doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Ecrit/R3] si Taille(sValeur) > 255 → le message « Famille : [sFamille] Clé : [sClef] Valeur : [sValeur] La valeur doit être comprise entre 0 et 255 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Ecrit/R4] si bRetour ET PAS Est_Parametre_Valide(sFamille, sClef) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Ecrit/R5] si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "B" ET sValeur <> "0" ET sValeur <> "1" → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] doit être un booléen (0,1) » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Ecrit/R6] si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "N" ET PAS EstNumérique(sValeur) → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] doit être numérique » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Ecrit/R7] si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "N" ET NombreDecimale > SYS_PARAMS_DEFINITIONS.Nombre_Decimale → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme nombre de décimale(s) : [SYS_PARAMS_DEFINITIONS.Nombre_Decimale] » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Ecrit/R8] si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "N" ET SYS_PARAMS_DEFINITIONS.Borne_Min <> "" ET val(sValeur) < val(SYS_PARAMS_DEFINITIONS.Borne_Min) → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne minimum : [SYS_PARAMS_DEFINITIONS.Borne_Min] » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Ecrit/R9] si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "N" ET SYS_PARAMS_DEFINITIONS.Borne_Max <> "" ET val(sValeur) > val(SYS_PARAMS_DEFINITIONS.Borne_Max) → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne maximum : [SYS_PARAMS_DEFINITIONS.Borne_Max] » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Ecrit/R10] si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "D" ET PAS DateValide(sValeur) ET sValeur <> "" → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] doit être une date » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Ecrit/R11] si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "D" ET SYS_PARAMS_DEFINITIONS.Borne_Min <> "" ET val(sValeur) < val(SYS_PARAMS_DEFINITIONS.Borne_Min) → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne minimum : [DateVersChaîne(SYS_PARAMS_DEFINITIONS.Borne_Min)] » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Ecrit/R12] si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "D" ET SYS_PARAMS_DEFINITIONS.Borne_Max <> "" ET val(sValeur) > val(SYS_PARAMS_DEFINITIONS.Borne_Max) → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne maximum : [DateVersChaîne(SYS_PARAMS_DEFINITIONS.Borne_Max)] » est affiché
    // Règle d'origine : [Utilitaires/Verifications_Adresse_Email/R2] si PAS (fic_VerifAdresses_Email:Get_Valeur_Rubrique(sChampEmailLocal) ~~ "") _ET_ EmailVérifieAdresse(sValeurAVerifier) <> emailAdresseValide ET nTypeSortie = 2 → le message « [sLibelle] E-Mail : [sValeurAVerifier] » est affiché
    // Règle d'origine : [Gestion_FeuxTricolores/Controle_Feux/R1] si :Donne_CouleurAAfficher() = 1 ET PAS bSilencieuxSurOrange ET PAS (OuiNon("Il y a des avertissements." + RC + "Valider ?") = Oui) → le message « Il y a des avertissements. Valider ? » est affiché
    // Règle d'origine : [Etats/Lance_Edition_Individuelle_PDF/R1] si SelectionRecue:Est_Envoie_Email() ET fRépertoireExiste(sRepertoire) ET PAS fRepSupprime(sRepertoire, frRécursif) → le message « Le répertoire : [sRepertoire] est en cours d'utilisation. génération annulée » est affiché
    // Règle d'origine : [Etats/Lance_Edition_Individuelle_PDF/R2] si SelectionRecue:Est_Envoie_Email() ET sRepertoire <> "" ET PAS fRepCrée(sRepertoire) → le message « [sModule] Création du répertoire : [sRepertoire] échouée ! [ErreurInfo(errMessage)] » est affiché
    // Règle d'origine : [Etats/Lance_Edition_Individuelle_PDF/R3] si Composant_Parametres.Parametre_Lit("Dossier[Préférences]", "GenPDFAussiPourSansMail") ET fRépertoireExiste(sRepertoire + "_SM") ET PAS fRepSupprime(sRepertoire + "_SM", frRécursif) → le message « Le répertoire : [sRepertoire]_SM est en cours d'utilisation. génération annulée » est affiché
    // Règle d'origine : [Etats/Lance_Edition_Individuelle_PDF/R4] si Composant_Parametres.Parametre_Lit("Dossier[Préférences]", "GenPDFAussiPourSansMail") ET sRepertoire <> "" ET PAS fRepCrée(sRepertoire + "_SM") → le message « [sModule] Création du répertoire : [sRepertoire]_SM échouée ! [ErreurInfo(errMessage)] » est affiché
    // Règle d'origine : [Etats/Traite_EditionIndividuellePDF/R1] si nTotalListe > 0 ET sTableMail DANS APPORTEURS..Nom ET SelectionRecue:Est_Envoie_Email() ET PAS (fOuvre(ComplèteRep(sRepertoireLocal) + "Detail_Mailing.txt", foLectureEcriture + foCréation) <> -1) → le message « [sModule] Création du fichier détail de mailing échoué [ErreurInfo(errMessage)] » est affiché
    // Règle d'origine : [Etats/Traite_EditionIndividuellePDF/R2] si nTotalListe > 0 ET SelectionRecue:bEtatFichier ET HFiltre(SelectionRecue:sTable, sFiltreIndividuel) = "" → le message « [HErreur] » est affiché
    // Règle d'origine : [Ecrans/MDIFenetre_En_Cours/R1] si sAlias = "" → `MDIFenetre_En_Cours` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : modification EMAILING_ENTETE (ligne ou valeurs à déterminer)
    // À reprendre : modification SYS_PARAMS_VALEURS (ligne ou valeurs à déterminer)
    // À reprendre : création SYS_PARAMS_VALEURS (ligne ou valeurs à déterminer)
    // À reprendre : création EMAILING_ENTETE (ligne ou valeurs à déterminer)
    // À reprendre : création EMAILING_DETAIL (ligne ou valeurs à déterminer)
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue Info
    // À reprendre : dialogue Dialogue
    // À reprendre : dialogue info
    // À reprendre : dialogue avertissement
    // À reprendre : dialogue erreur
    // À reprendre : dialogue OuiNon
    // À reprendre : dialogue Avertissement
    // À reprendre : appel Lance_Edition
    // À reprendre : appel RAD_AFFICHE
    navigate("detail-des-messages");
  }

  async function reeditionDesFactures() {
    // Règle d'origine : [Etats/Lance_Edition/R1] si PAS (sReference = "EN_OP_001") ET PAS (sReference = "EN_OP_002") ET PAS (sReference = "EN_OP_003") ET PAS (sReference = "PD_OP_001") ET PAS (sReference = "PD_OP_002") ET PAS (sReference = "PD_OP_003") ET PAS (sReference = "PD_OP_004") ET PAS (sReference = "PD_OP_005") ET PAS (sReference = "SO_OP_001") ET PAS (sReference = "SO_OP_002") ET PAS (sReference = "SO_OP_003") ET PAS (sReference = "AP-TR-001") ET bApercu ET maSelection_etat:sSelectionSQLTotale <> "" ET maSelection_etat:bEtatFichier ET HFiltre(maSelection_etat:sTable, maSelection_etat:sSelectionSQLTotale) = "" → le message « [HErreur] » est affiché
    // Règle d'origine : [Etats/Controle_edition_valide/R1] si (sReference = "AP_LC_005" OU sReference = "FA_IF_001" OU sReference = "FA_IF_002") ET Apports_Procedures.Apports_GP_Caves_nonRepartis(maGestionFeux) > 0 → `Controle_edition_valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Etats/Remplir_Selection_Impression/R1] si PAS (bOk) → le message « Référence : [sReference] inconnue ! » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R1] si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « La famille doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R2] si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « La clé doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R3] si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // Règle d'origine : [Etats/Remplir_Selection_Impression_Parts_Sociales/R1] si PAS (sReference = "PA-EC-01" OU sReference = "PA-EC-02" OU sReference = "PA-EC-03") ET PAS (sReference = "PA-EC-04") ET PAS (sReference = "PA-AG-01") ET PAS (sReference = "PA-AG-02") ET PAS (sReference = "PA_EC_05") → `Remplir_Selection_Impression_Parts_Sociales` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Etats/Remplir_Selection_Impression_Apporteurs/R1] si PAS (sReference = "AP_LC_001" OU sReference = "AP_LC_002" OU sReference = "AP_LC_003" OU sReference = "AP_LC_004" OU sReference = "AP_LC_005") ET PAS (sReference = "AP_FA_001") ET PAS (sReference = "AP_CO_001" OU sReference = "AP_CO_002" OU sReference = "AP_CO_004") ET PAS (sReference = "AP_CO_003") → `Remplir_Selection_Impression_Apporteurs` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Etats/Remplir_Selection_Impression_Apports/R1] si PAS (sReference = "AM_EC_001") ET PAS (sReference = "AM_EC_002") ET PAS (sReference = "AM_EC_003") ET PAS (sReference = "AM_JL_001" OU sReference = "AM_JL_002" OU sReference = "AM_JL_003" OU sReference = "AM_JL_004") ET PAS (sReference = "AM_JL_005") ET PAS (sReference = "AM_RP_001") ET PAS (sReference = "AM_CO_001") → `Remplir_Selection_Impression_Apports` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Etats/Remplir_Selection_Impression_Compta/R1] si PAS (sReference = "CO-FA-01" OU sReference = "CO-FA-02" OU sReference = "CO-FA-03") ET PAS (sReference = "CO-FA-04") ET PAS (sReference = "CO-FA-05") → `Remplir_Selection_Impression_Compta` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Etats/Remplir_Selection_Impression_Virements/R1] si PAS (sReference = "VI_EC_01" OU sReference = "VI_EC_01_DIRECT") ET PAS (sReference = "VI_EC_04" OU sReference = "VI_EC_04_DIRECT") ET PAS (sReference = "VI_EC_02" OU sReference = "VI_EC_02_DIRECT") ET PAS (sReference = "VI_EC_03" OU sReference = "VI_EC_03_DIRECT") ET PAS (sReference = "VI_EC_05" OU sReference = "VI_EC_05_DIRECT") → `Remplir_Selection_Impression_Virements` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Etats/Remplir_Selection_Impression_FranceAgrimer/R1] si PAS (sReference = "FA_IF_001") ET PAS (sReference = "FA_IF_002") ET PAS (sReference = "FA_PV_001") ET PAS (sReference = "FA_PV_002") ET PAS (sReference = "FA_PV_003") ET PAS (sReference = "FA_AU_001") ET PAS (sReference = "FA_AU_002") ET PAS (sReference = "FA_AU_003") ET PAS (sReference = "FA_LC_001") → `Remplir_Selection_Impression_FranceAgrimer` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Etats/Remplir_Selection_Impression_Produits/R1] si PAS (sReference = "PD_RG_001" OU sReference = "PD_RG_002") → `Remplir_Selection_Impression_Produits` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Etats/Controle_MDP_Utilisateur_RGPD/R1] si Variables.bRGP_ACTIF _ET_ Composant_RGPD.Renvoi_Protection_Active(sValEdition) ET PAS Composant_RGPD.Demande_Saisie_MDP_Utilisateur(SOCIETE.Raison_sociale, sMDP_ADMIN_Crypte) → le message « Mot de passe RGPD incorrect » est affiché
    // Règle d'origine : [clSelection/Selectionner/R1] si PAS (Ouvre(FEN_selection, objet, bConstruitListe, bCompteNombre, bFocusPremierChamp)) → `maSelection_etat:Selectionner` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Etats/Lance_Edition_CasParticulier_ApresSelection/R1] si sReference = "CO-FA-02" ET HNbEnr(Req_PREFACTURES_ENTETES) > 0 ET Dialogue("Confirmez-vous le passage de %1 préfactures en factures ? Total H.T= %2 € Total T.V.A= %3 € Total T.T.C= %4 €", nTotal, NumériqueVersChaîne(mTotal_HT, ",2fS"), NumériqueVersChaîne(mTotal_TVA, ",2fS"), NumériqueVersChaîne(mTotal_TTC, ",2fS")) = 2 → le message « Confirmez-vous le passage de [nTotal] préfactures en factures ? Total H.T= [NumériqueVersChaîne(mTotal_HT, ",2fS")] € Total T.V.A= [NumériqueVersChaîne(mTotal_TVA, ",2fS")] € Total T.T.C= [NumériqueVersChaîne(mTotal_TTC, ",2fS")] € » est affiché
    // Règle d'origine : [Etats/Lance_Edition_CasParticulier_ApresSelection/R2] si sReference = "CO-FA-02" ET HNbEnr(Req_PREFACTURES_ENTETES) > 0 ET PAS tabCl_Prefacture_Entete[nIndex]:maGestionFeux:Controle_Feux(Vrai) ET tabCl_Prefacture_Entete[nIndex]:maGestionFeux:tabElements[nCompteur]:nNiveau = 2 → le message « Préfacture N ° [tabCl_Prefacture_Entete[nIndex]:NUM_PREFACTURE] [tabCl_Prefacture_Entete[nIndex]:maGestionFeux:tabElements[nCompteur]:sMessage] » est affiché
    // Règle d'origine : [Etats/Lance_Edition_CasParticulier_ApresSelection/R3] si sReference = "CO-FA-02" ET HNbEnr(Req_PREFACTURES_ENTETES) > 0 ET tabCl_Prefacture_Entete[nIndex]:maGestionFeux:Controle_Feux(Vrai) ET tabCl_Prefacture_Entete[nIndex]:Est_Facture() → le message « Préfacture N ° [tabCl_Prefacture_Entete[nIndex]:NUM_PREFACTURE] déjà facturée » est affiché
    // Règle d'origine : [Etats/Lance_Edition_CasParticulier_ApresSelection/R4] si sReference = "CO-FA-02" ET HNbEnr(Req_PREFACTURES_ENTETES) > 0 ET PAS (MonRejet:Get_Nombre_Rejets() = 0) → le message « Présence d'anomalie(s) dans les préfacture(s) sélectionnée(s). Traitement annulé. » est affiché
    // Règle d'origine : [Etats/Lance_Edition_CasParticulier_ApresSelection/R5] si sReference = "CO-FA-02" ET PAS (HNbEnr(Req_PREFACTURES_ENTETES) > 0) → le message « Aucune Préfacture ne correspond à la sélection » est affiché
    // Règle d'origine : [clREJETSIMPORTS/RejetFin/R1] si TableauOccurrence(:ttabelements) > 0 → `MonRejet:RejetFin` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [clSelection/Get_ValeurChoixMultiple/R1] si PAS (TableauCherche(:tChoixMultiple, tcLinéaire, "sNom", sNom) > 0) → `maSelection_etat:Get_ValeurChoixMultiple` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Composant_Parametres/Parametre_Ecrit/R1] si taille(sFamille) = 0 OU taille(sFamille) > 50 → le message « Famille : [sFamille] Clé : [sClef] La famille doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Ecrit/R2] si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « Famille : [sFamille] Clé : [sClef] La clé doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Ecrit/R3] si Taille(sValeur) > 255 → le message « Famille : [sFamille] Clé : [sClef] Valeur : [sValeur] La valeur doit être comprise entre 0 et 255 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Ecrit/R4] si bRetour ET PAS Est_Parametre_Valide(sFamille, sClef) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Ecrit/R5] si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "B" ET sValeur <> "0" ET sValeur <> "1" → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] doit être un booléen (0,1) » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Ecrit/R6] si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "N" ET PAS EstNumérique(sValeur) → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] doit être numérique » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Ecrit/R7] si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "N" ET NombreDecimale > SYS_PARAMS_DEFINITIONS.Nombre_Decimale → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme nombre de décimale(s) : [SYS_PARAMS_DEFINITIONS.Nombre_Decimale] » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Ecrit/R8] si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "N" ET SYS_PARAMS_DEFINITIONS.Borne_Min <> "" ET val(sValeur) < val(SYS_PARAMS_DEFINITIONS.Borne_Min) → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne minimum : [SYS_PARAMS_DEFINITIONS.Borne_Min] » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Ecrit/R9] si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "N" ET SYS_PARAMS_DEFINITIONS.Borne_Max <> "" ET val(sValeur) > val(SYS_PARAMS_DEFINITIONS.Borne_Max) → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne maximum : [SYS_PARAMS_DEFINITIONS.Borne_Max] » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Ecrit/R10] si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "D" ET PAS DateValide(sValeur) ET sValeur <> "" → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] doit être une date » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Ecrit/R11] si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "D" ET SYS_PARAMS_DEFINITIONS.Borne_Min <> "" ET val(sValeur) < val(SYS_PARAMS_DEFINITIONS.Borne_Min) → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne minimum : [DateVersChaîne(SYS_PARAMS_DEFINITIONS.Borne_Min)] » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Ecrit/R12] si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "D" ET SYS_PARAMS_DEFINITIONS.Borne_Max <> "" ET val(sValeur) > val(SYS_PARAMS_DEFINITIONS.Borne_Max) → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne maximum : [DateVersChaîne(SYS_PARAMS_DEFINITIONS.Borne_Max)] » est affiché
    // Règle d'origine : [Utilitaires/Verifications_Adresse_Email/R2] si PAS (fic_VerifAdresses_Email:Get_Valeur_Rubrique(sChampEmailLocal) ~~ "") _ET_ EmailVérifieAdresse(sValeurAVerifier) <> emailAdresseValide ET nTypeSortie = 2 → le message « [sLibelle] E-Mail : [sValeurAVerifier] » est affiché
    // Règle d'origine : [Etats/Lance_Edition_Individuelle_PDF/R1] si SelectionRecue:Est_Envoie_Email() ET fRépertoireExiste(sRepertoire) ET PAS fRepSupprime(sRepertoire, frRécursif) → le message « Le répertoire : [sRepertoire] est en cours d'utilisation. génération annulée » est affiché
    // Règle d'origine : [Etats/Lance_Edition_Individuelle_PDF/R2] si SelectionRecue:Est_Envoie_Email() ET sRepertoire <> "" ET PAS fRepCrée(sRepertoire) → le message « [sModule] Création du répertoire : [sRepertoire] échouée ! [ErreurInfo(errMessage)] » est affiché
    // Règle d'origine : [Etats/Lance_Edition_Individuelle_PDF/R3] si Composant_Parametres.Parametre_Lit("Dossier[Préférences]", "GenPDFAussiPourSansMail") ET fRépertoireExiste(sRepertoire + "_SM") ET PAS fRepSupprime(sRepertoire + "_SM", frRécursif) → le message « Le répertoire : [sRepertoire]_SM est en cours d'utilisation. génération annulée » est affiché
    // Règle d'origine : [Etats/Lance_Edition_Individuelle_PDF/R4] si Composant_Parametres.Parametre_Lit("Dossier[Préférences]", "GenPDFAussiPourSansMail") ET sRepertoire <> "" ET PAS fRepCrée(sRepertoire + "_SM") → le message « [sModule] Création du répertoire : [sRepertoire]_SM échouée ! [ErreurInfo(errMessage)] » est affiché
    // Règle d'origine : [Etats/Traite_EditionIndividuellePDF/R1] si nTotalListe > 0 ET sTableMail DANS APPORTEURS..Nom ET SelectionRecue:Est_Envoie_Email() ET PAS (fOuvre(ComplèteRep(sRepertoireLocal) + "Detail_Mailing.txt", foLectureEcriture + foCréation) <> -1) → le message « [sModule] Création du fichier détail de mailing échoué [ErreurInfo(errMessage)] » est affiché
    // Règle d'origine : [Etats/Traite_EditionIndividuellePDF/R2] si nTotalListe > 0 ET SelectionRecue:bEtatFichier ET HFiltre(SelectionRecue:sTable, sFiltreIndividuel) = "" → le message « [HErreur] » est affiché
    // Règle d'origine : [Ecrans/MDIFenetre_En_Cours/R1] si sAlias = "" → `MDIFenetre_En_Cours` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : modification EMAILING_ENTETE (ligne ou valeurs à déterminer)
    // À reprendre : modification SYS_PARAMS_VALEURS (ligne ou valeurs à déterminer)
    // À reprendre : création SYS_PARAMS_VALEURS (ligne ou valeurs à déterminer)
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue Info
    // À reprendre : dialogue Dialogue
    // À reprendre : dialogue info
    // À reprendre : dialogue avertissement
    // À reprendre : dialogue erreur
    // À reprendre : dialogue Avertissement
    // À reprendre : appel Lance_Reedition_des_factures
    navigate("detail-des-messages");
  }

  async function nouveauInser() {
    // Règle d'origine : [Table_PREFACTURES_ENTETES/Ouvre_Fiche/R1] si sModeOuverture = "Création" ET PAS BDD.Controle_Avant_Modifications(sNomFic, "", 1) → le traitement est interrompu
    // Règle d'origine : [BDD/Controle_Avant_Modifications/R3] si sTable = APPORT_TRANSFERT..Nom ET nAction DANS 3 ET Apports_Procedures.Transfert_Avec_Relogement_Prod() ET FicDonnees_Controle_Avant_Suppression.FicDonnees.IDOPERATIONS_ENTETES_SORTIE = 0 → le message « Transfert N° [FicDonnees_Controle_Avant_Suppression.FicDonnees.IDAPPORT_TRANSFERT] La suppression des transferts d'apports n'est pas possible (opérations de relogements créées automatiquement) » est affiché
    // Règle d'origine : [BDD/Controle_Avant_Modifications/R4] si sTable = APPORT_TRANSFERT..Nom ET nAction DANS 3 ET Apports_Procedures.Transfert_Avec_Relogement_Prod() ET PAS (FicDonnees_Controle_Avant_Suppression.FicDonnees.IDOPERATIONS_ENTETES_SORTIE = 0) ET HLitRecherchePremier(OPERATIONS_ENTETES, IDOPERATIONS_ENTETES, FicDonnees_Controle_Avant_Suppression.FicDonnees.IDOPERATIONS_ENTETES_SORTIE) ET PAS Gestion_DRM.Controle_DepotDRM(OPERATIONS_ENTETES.AAAAMM, Vrai) → le message « Transfert N° [FicDonnees_Controle_Avant_Suppression.FicDonnees.IDAPPORT_TRANSFERT] La suppression des transferts d'apports n'est pas possible (opérations de relogements crées automatiquement sur un mois dont la DRM est clôturé) » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R1] si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « La famille doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R2] si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « La clé doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R3] si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // Règle d'origine : [Gestion_Niveau_Securite/Demande_Autorisation/R1] si Saisie(<§?150EB3FC0190A5FD§>, sMotDePasse, sQuestion) = 1 ET SansEspace(sMotDePasse) <> "" ET PAS (nNiveauAccorde > 0 ET nNiveauAccorde <= nNiveauDemande) → le message « Accès protégé niveau [nNiveauDemande] refusé. » est affiché
    // Règle d'origine : [Composant_Parametres/Est_Parametre_Valide/R1] si PAS (HLitRecherchePremier(SYS_PARAMS_DEFINITIONS, FamilleClef, [sFamille, sClef])) → `Est_Parametre_Valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Ecrans/MDIFenetre_En_Cours/R1] si sAlias = "" → `MDIFenetre_En_Cours` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue Info
    // À reprendre : dialogue Dialogue
    // À reprendre : dialogue info
    // À reprendre : appel Ouvre_Fiche
    ouvrir("liste-des-prefactures-fiche");
  }

  async function modifierCtrlM() {
    // Règle d'origine : [Table_PREFACTURES_ENTETES/Ouvre_Fiche/R2] si (sModeOuverture = "Modif" OU sModeOuverture = "Visu") ET TableSelectOccurrence(sTable) = 0 → le message « Aucune ligne sélectionnée dans la liste en cours » est affiché
    // Règle d'origine : [Table_PREFACTURES_ENTETES/Ouvre_Fiche/R3] si (sModeOuverture = "Modif" OU sModeOuverture = "Visu") ET PAS (TableSelectOccurrence(sTable) = 0) ET TableSelectOccurrence(sTable) >= 1000 ET Dialogue("Vous avez demandé à passer en modification sur %1 fiche(s). Cette opération peut être relativement longue.", nNombreLigne) = 2 → le message « Vous avez demandé à passer en modification sur [nNombreLigne] fiche(s). Cette opération peut être relativement longue. » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R1] si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « La famille doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R2] si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « La clé doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R3] si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // Règle d'origine : [Composant_Parametres/Est_Parametre_Valide/R1] si PAS (HLitRecherchePremier(SYS_PARAMS_DEFINITIONS, FamilleClef, [sFamille, sClef])) → `Est_Parametre_Valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Ecrans/MDIFenetre_En_Cours/R1] si sAlias = "" → `MDIFenetre_En_Cours` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue Dialogue
    // À reprendre : dialogue info
    // À reprendre : appel Ouvre_Fiche
    ouvrir("liste-des-prefactures-fiche");
  }

  async function supprimerSuppr() {
    // Règle d'origine : [Table_PREFACTURES_ENTETES/Supprimer/R1] si TableSelectOccurrence(sTable) = 0 → le message « Aucune ligne sélectionnée dans la liste en cours » est affiché
    // Règle d'origine : [Table_PREFACTURES_ENTETES/Supprimer/R2] si PAS (TableSelectOccurrence(sTable) = 0) ET Dialogue("%1", sMessage, sVerbeConfirmation) = 1 ET OngletTable = 1 ET PAS ExécuteTraitement("BDD.Controle_Avant_Modifications", trtProcédureProjet, sNomFic, sFiltre, 3) → le traitement est interrompu
    // Règle d'origine : [BDD/Bloque_Enregistrement/R1] si HNumEnr(sTable) > 0 ET HErreurBlocage() ET PAS (bBlocageObligatoire) → `Bloque_Enregistrement` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [BDD/Bloque_Enregistrement/R2] si HNumEnr(sTable) > 0 ET PAS (HEtat() = hEtatActif) → `Bloque_Enregistrement` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : suppression sNomFic (table absente du modèle)
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue Dialogue
    // À reprendre : dialogue info
    // À reprendre : dialogue Info
    // À reprendre : appel Supprimer
    setMessage("« Supprimer (Suppr) » : à réaliser.");
  }

  async function imprimerCtrlP() {
    // Règle d'origine : [Etats/Lance_Edition/R1] si PAS (sReference = "EN_OP_001") ET PAS (sReference = "EN_OP_002") ET PAS (sReference = "EN_OP_003") ET PAS (sReference = "PD_OP_001") ET PAS (sReference = "PD_OP_002") ET PAS (sReference = "PD_OP_003") ET PAS (sReference = "PD_OP_004") ET PAS (sReference = "PD_OP_005") ET PAS (sReference = "SO_OP_001") ET PAS (sReference = "SO_OP_002") ET PAS (sReference = "SO_OP_003") ET PAS (sReference = "AP-TR-001") ET bApercu ET maSelection_etat:sSelectionSQLTotale <> "" ET maSelection_etat:bEtatFichier ET HFiltre(maSelection_etat:sTable, maSelection_etat:sSelectionSQLTotale) = "" → le message « [HErreur] » est affiché
    // Règle d'origine : [Etats/Controle_edition_valide/R1] si (sReference = "AP_LC_005" OU sReference = "FA_IF_001" OU sReference = "FA_IF_002") ET Apports_Procedures.Apports_GP_Caves_nonRepartis(maGestionFeux) > 0 → `Controle_edition_valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Etats/Remplir_Selection_Impression/R1] si PAS (bOk) → le message « Référence : [sReference] inconnue ! » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R1] si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « La famille doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R2] si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « La clé doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R3] si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // Règle d'origine : [Etats/Remplir_Selection_Impression_Parts_Sociales/R1] si PAS (sReference = "PA-EC-01" OU sReference = "PA-EC-02" OU sReference = "PA-EC-03") ET PAS (sReference = "PA-EC-04") ET PAS (sReference = "PA-AG-01") ET PAS (sReference = "PA-AG-02") ET PAS (sReference = "PA_EC_05") → `Remplir_Selection_Impression_Parts_Sociales` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Etats/Remplir_Selection_Impression_Apporteurs/R1] si PAS (sReference = "AP_LC_001" OU sReference = "AP_LC_002" OU sReference = "AP_LC_003" OU sReference = "AP_LC_004" OU sReference = "AP_LC_005") ET PAS (sReference = "AP_FA_001") ET PAS (sReference = "AP_CO_001" OU sReference = "AP_CO_002" OU sReference = "AP_CO_004") ET PAS (sReference = "AP_CO_003") → `Remplir_Selection_Impression_Apporteurs` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Etats/Remplir_Selection_Impression_Apports/R1] si PAS (sReference = "AM_EC_001") ET PAS (sReference = "AM_EC_002") ET PAS (sReference = "AM_EC_003") ET PAS (sReference = "AM_JL_001" OU sReference = "AM_JL_002" OU sReference = "AM_JL_003" OU sReference = "AM_JL_004") ET PAS (sReference = "AM_JL_005") ET PAS (sReference = "AM_RP_001") ET PAS (sReference = "AM_CO_001") → `Remplir_Selection_Impression_Apports` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Etats/Remplir_Selection_Impression_Compta/R1] si PAS (sReference = "CO-FA-01" OU sReference = "CO-FA-02" OU sReference = "CO-FA-03") ET PAS (sReference = "CO-FA-04") ET PAS (sReference = "CO-FA-05") → `Remplir_Selection_Impression_Compta` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Etats/Remplir_Selection_Impression_Virements/R1] si PAS (sReference = "VI_EC_01" OU sReference = "VI_EC_01_DIRECT") ET PAS (sReference = "VI_EC_04" OU sReference = "VI_EC_04_DIRECT") ET PAS (sReference = "VI_EC_02" OU sReference = "VI_EC_02_DIRECT") ET PAS (sReference = "VI_EC_03" OU sReference = "VI_EC_03_DIRECT") ET PAS (sReference = "VI_EC_05" OU sReference = "VI_EC_05_DIRECT") → `Remplir_Selection_Impression_Virements` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Etats/Remplir_Selection_Impression_FranceAgrimer/R1] si PAS (sReference = "FA_IF_001") ET PAS (sReference = "FA_IF_002") ET PAS (sReference = "FA_PV_001") ET PAS (sReference = "FA_PV_002") ET PAS (sReference = "FA_PV_003") ET PAS (sReference = "FA_AU_001") ET PAS (sReference = "FA_AU_002") ET PAS (sReference = "FA_AU_003") ET PAS (sReference = "FA_LC_001") → `Remplir_Selection_Impression_FranceAgrimer` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Etats/Remplir_Selection_Impression_Produits/R1] si PAS (sReference = "PD_RG_001" OU sReference = "PD_RG_002") → `Remplir_Selection_Impression_Produits` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Etats/Controle_MDP_Utilisateur_RGPD/R1] si Variables.bRGP_ACTIF _ET_ Composant_RGPD.Renvoi_Protection_Active(sValEdition) ET PAS Composant_RGPD.Demande_Saisie_MDP_Utilisateur(SOCIETE.Raison_sociale, sMDP_ADMIN_Crypte) → le message « Mot de passe RGPD incorrect » est affiché
    // Règle d'origine : [clSelection/Selectionner/R1] si PAS (Ouvre(FEN_selection, objet, bConstruitListe, bCompteNombre, bFocusPremierChamp)) → `maSelection_etat:Selectionner` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Etats/Lance_Edition_CasParticulier_ApresSelection/R1] si sReference = "CO-FA-02" ET HNbEnr(Req_PREFACTURES_ENTETES) > 0 ET Dialogue("Confirmez-vous le passage de %1 préfactures en factures ? Total H.T= %2 € Total T.V.A= %3 € Total T.T.C= %4 €", nTotal, NumériqueVersChaîne(mTotal_HT, ",2fS"), NumériqueVersChaîne(mTotal_TVA, ",2fS"), NumériqueVersChaîne(mTotal_TTC, ",2fS")) = 2 → le message « Confirmez-vous le passage de [nTotal] préfactures en factures ? Total H.T= [NumériqueVersChaîne(mTotal_HT, ",2fS")] € Total T.V.A= [NumériqueVersChaîne(mTotal_TVA, ",2fS")] € Total T.T.C= [NumériqueVersChaîne(mTotal_TTC, ",2fS")] € » est affiché
    // Règle d'origine : [Etats/Lance_Edition_CasParticulier_ApresSelection/R2] si sReference = "CO-FA-02" ET HNbEnr(Req_PREFACTURES_ENTETES) > 0 ET PAS tabCl_Prefacture_Entete[nIndex]:maGestionFeux:Controle_Feux(Vrai) ET tabCl_Prefacture_Entete[nIndex]:maGestionFeux:tabElements[nCompteur]:nNiveau = 2 → le message « Préfacture N ° [tabCl_Prefacture_Entete[nIndex]:NUM_PREFACTURE] [tabCl_Prefacture_Entete[nIndex]:maGestionFeux:tabElements[nCompteur]:sMessage] » est affiché
    // Règle d'origine : [Etats/Lance_Edition_CasParticulier_ApresSelection/R3] si sReference = "CO-FA-02" ET HNbEnr(Req_PREFACTURES_ENTETES) > 0 ET tabCl_Prefacture_Entete[nIndex]:maGestionFeux:Controle_Feux(Vrai) ET tabCl_Prefacture_Entete[nIndex]:Est_Facture() → le message « Préfacture N ° [tabCl_Prefacture_Entete[nIndex]:NUM_PREFACTURE] déjà facturée » est affiché
    // Règle d'origine : [Etats/Lance_Edition_CasParticulier_ApresSelection/R4] si sReference = "CO-FA-02" ET HNbEnr(Req_PREFACTURES_ENTETES) > 0 ET PAS (MonRejet:Get_Nombre_Rejets() = 0) → le message « Présence d'anomalie(s) dans les préfacture(s) sélectionnée(s). Traitement annulé. » est affiché
    // Règle d'origine : [Etats/Lance_Edition_CasParticulier_ApresSelection/R5] si sReference = "CO-FA-02" ET PAS (HNbEnr(Req_PREFACTURES_ENTETES) > 0) → le message « Aucune Préfacture ne correspond à la sélection » est affiché
    // Règle d'origine : [clREJETSIMPORTS/RejetFin/R1] si TableauOccurrence(:ttabelements) > 0 → `MonRejet:RejetFin` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [clSelection/Get_ValeurChoixMultiple/R1] si PAS (TableauCherche(:tChoixMultiple, tcLinéaire, "sNom", sNom) > 0) → `maSelection_etat:Get_ValeurChoixMultiple` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Composant_Parametres/Parametre_Ecrit/R1] si taille(sFamille) = 0 OU taille(sFamille) > 50 → le message « Famille : [sFamille] Clé : [sClef] La famille doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Ecrit/R2] si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « Famille : [sFamille] Clé : [sClef] La clé doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Ecrit/R3] si Taille(sValeur) > 255 → le message « Famille : [sFamille] Clé : [sClef] Valeur : [sValeur] La valeur doit être comprise entre 0 et 255 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Ecrit/R4] si bRetour ET PAS Est_Parametre_Valide(sFamille, sClef) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Ecrit/R5] si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "B" ET sValeur <> "0" ET sValeur <> "1" → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] doit être un booléen (0,1) » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Ecrit/R6] si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "N" ET PAS EstNumérique(sValeur) → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] doit être numérique » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Ecrit/R7] si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "N" ET NombreDecimale > SYS_PARAMS_DEFINITIONS.Nombre_Decimale → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme nombre de décimale(s) : [SYS_PARAMS_DEFINITIONS.Nombre_Decimale] » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Ecrit/R8] si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "N" ET SYS_PARAMS_DEFINITIONS.Borne_Min <> "" ET val(sValeur) < val(SYS_PARAMS_DEFINITIONS.Borne_Min) → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne minimum : [SYS_PARAMS_DEFINITIONS.Borne_Min] » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Ecrit/R9] si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "N" ET SYS_PARAMS_DEFINITIONS.Borne_Max <> "" ET val(sValeur) > val(SYS_PARAMS_DEFINITIONS.Borne_Max) → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne maximum : [SYS_PARAMS_DEFINITIONS.Borne_Max] » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Ecrit/R10] si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "D" ET PAS DateValide(sValeur) ET sValeur <> "" → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] doit être une date » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Ecrit/R11] si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "D" ET SYS_PARAMS_DEFINITIONS.Borne_Min <> "" ET val(sValeur) < val(SYS_PARAMS_DEFINITIONS.Borne_Min) → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne minimum : [DateVersChaîne(SYS_PARAMS_DEFINITIONS.Borne_Min)] » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Ecrit/R12] si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "D" ET SYS_PARAMS_DEFINITIONS.Borne_Max <> "" ET val(sValeur) > val(SYS_PARAMS_DEFINITIONS.Borne_Max) → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne maximum : [DateVersChaîne(SYS_PARAMS_DEFINITIONS.Borne_Max)] » est affiché
    // Règle d'origine : [Utilitaires/Verifications_Adresse_Email/R2] si PAS (fic_VerifAdresses_Email:Get_Valeur_Rubrique(sChampEmailLocal) ~~ "") _ET_ EmailVérifieAdresse(sValeurAVerifier) <> emailAdresseValide ET nTypeSortie = 2 → le message « [sLibelle] E-Mail : [sValeurAVerifier] » est affiché
    // Règle d'origine : [Etats/Lance_Edition_Individuelle_PDF/R1] si SelectionRecue:Est_Envoie_Email() ET fRépertoireExiste(sRepertoire) ET PAS fRepSupprime(sRepertoire, frRécursif) → le message « Le répertoire : [sRepertoire] est en cours d'utilisation. génération annulée » est affiché
    // Règle d'origine : [Etats/Lance_Edition_Individuelle_PDF/R2] si SelectionRecue:Est_Envoie_Email() ET sRepertoire <> "" ET PAS fRepCrée(sRepertoire) → le message « [sModule] Création du répertoire : [sRepertoire] échouée ! [ErreurInfo(errMessage)] » est affiché
    // Règle d'origine : [Etats/Lance_Edition_Individuelle_PDF/R3] si Composant_Parametres.Parametre_Lit("Dossier[Préférences]", "GenPDFAussiPourSansMail") ET fRépertoireExiste(sRepertoire + "_SM") ET PAS fRepSupprime(sRepertoire + "_SM", frRécursif) → le message « Le répertoire : [sRepertoire]_SM est en cours d'utilisation. génération annulée » est affiché
    // Règle d'origine : [Etats/Lance_Edition_Individuelle_PDF/R4] si Composant_Parametres.Parametre_Lit("Dossier[Préférences]", "GenPDFAussiPourSansMail") ET sRepertoire <> "" ET PAS fRepCrée(sRepertoire + "_SM") → le message « [sModule] Création du répertoire : [sRepertoire]_SM échouée ! [ErreurInfo(errMessage)] » est affiché
    // Règle d'origine : [Etats/Traite_EditionIndividuellePDF/R1] si nTotalListe > 0 ET sTableMail DANS APPORTEURS..Nom ET SelectionRecue:Est_Envoie_Email() ET PAS (fOuvre(ComplèteRep(sRepertoireLocal) + "Detail_Mailing.txt", foLectureEcriture + foCréation) <> -1) → le message « [sModule] Création du fichier détail de mailing échoué [ErreurInfo(errMessage)] » est affiché
    // Règle d'origine : [Etats/Traite_EditionIndividuellePDF/R2] si nTotalListe > 0 ET SelectionRecue:bEtatFichier ET HFiltre(SelectionRecue:sTable, sFiltreIndividuel) = "" → le message « [HErreur] » est affiché
    // Règle d'origine : [Ecrans/MDIFenetre_En_Cours/R1] si sAlias = "" → `MDIFenetre_En_Cours` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : modification EMAILING_ENTETE (ligne ou valeurs à déterminer)
    // À reprendre : modification SYS_PARAMS_VALEURS (ligne ou valeurs à déterminer)
    // À reprendre : création SYS_PARAMS_VALEURS (ligne ou valeurs à déterminer)
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue Info
    // À reprendre : dialogue Dialogue
    // À reprendre : dialogue info
    // À reprendre : dialogue avertissement
    // À reprendre : dialogue erreur
    // À reprendre : dialogue Avertissement
    // À reprendre : appel Lance_Reedition_des_Factures
    // À reprendre : appel Lance_Edition_des_Prefactures
    // À reprendre : appel Imprimer
    navigate("detail-des-messages");
  }

  async function garderCtrlG() {
    // À reprendre : appel Garder
    setMessage("« Garder (Ctrl+G) » : à réaliser.");
  }

  async function fermerAction() {
    // À reprendre : appel ferme
    fermer();
  }

  async function consulter() {
    // Règle d'origine : [Table_PREFACTURES_ENTETES/Ouvre_Fiche/R2] si (sModeOuverture = "Modif" OU sModeOuverture = "Visu") ET TableSelectOccurrence(sTable) = 0 → le message « Aucune ligne sélectionnée dans la liste en cours » est affiché
    // Règle d'origine : [Table_PREFACTURES_ENTETES/Ouvre_Fiche/R3] si (sModeOuverture = "Modif" OU sModeOuverture = "Visu") ET PAS (TableSelectOccurrence(sTable) = 0) ET TableSelectOccurrence(sTable) >= 1000 ET Dialogue("Vous avez demandé à passer en modification sur %1 fiche(s). Cette opération peut être relativement longue.", nNombreLigne) = 2 → le message « Vous avez demandé à passer en modification sur [nNombreLigne] fiche(s). Cette opération peut être relativement longue. » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R1] si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « La famille doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R2] si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « La clé doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R3] si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // Règle d'origine : [Composant_Parametres/Est_Parametre_Valide/R1] si PAS (HLitRecherchePremier(SYS_PARAMS_DEFINITIONS, FamilleClef, [sFamille, sClef])) → `Est_Parametre_Valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Ecrans/MDIFenetre_En_Cours/R1] si sAlias = "" → `MDIFenetre_En_Cours` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue Dialogue
    // À reprendre : dialogue info
    // À reprendre : appel Ouvre_Fiche
    ouvrir("liste-des-prefactures-fiche");
  }

  async function toutVoir() {
    // À reprendre : appel ToutVoir
    setMessage("« Tout Voir » : à réaliser.");
  }

  async function selectionner() {
    // À reprendre : appel Genere_Filtre
    // À reprendre : appel ferme
    fermer();
  }

  return (
    <section className="screen" data-ecran={"Table_PREFACTURES_ENTETES"}>
      <h1>{"Liste des préfactures"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"Identifiant de PREFACTURES_ENTETES"}</span>
          <input data-testid={"IDPREFACTURES_ENTETES"} value={values["IDPREFACTURES_ENTETES"] ?? ''} onChange={(event) => change("IDPREFACTURES_ENTETES", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Campagne"}</span>
          <input data-testid={"CAMPAGNE"} value={values["CAMPAGNE"] ?? ''} onChange={(event) => change("CAMPAGNE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"N° préfacture"}</span>
          <input data-testid={"NUM_PREFACTURE"} value={values["NUM_PREFACTURE"] ?? ''} onChange={(event) => change("NUM_PREFACTURE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Date"}</span>
          <input data-testid={"DATE_PREFACTURE"} value={values["DATE_PREFACTURE"] ?? ''} onChange={(event) => change("DATE_PREFACTURE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"N° facture"}</span>
          <input data-testid={"NUM_FACTURE"} value={values["NUM_FACTURE"] ?? ''} onChange={(event) => change("NUM_FACTURE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Date facture"}</span>
          <input data-testid={"DATE_FACTURE"} value={values["DATE_FACTURE"] ?? ''} onChange={(event) => change("DATE_FACTURE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Type de préfacture"}</span>
          <input data-testid={"TYPE"} value={values["TYPE"] ?? ''} onChange={(event) => change("TYPE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Type"}</span>
          <input data-testid={"LIBELLE_TYPE"} value={values["LIBELLE_TYPE"] ?? ''} onChange={(event) => change("LIBELLE_TYPE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDCONTRAT"}</span>
          <input data-testid={"IDCONTRAT"} value={values["IDCONTRAT"] ?? ''} onChange={(event) => change("IDCONTRAT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDAPPORTEURS"}</span>
          <input data-testid={"IDAPPORTEURS"} value={values["IDAPPORTEURS"] ?? ''} onChange={(event) => change("IDAPPORTEURS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Code apporteur"}</span>
          <input data-testid={"CODE_APPORTEUR"} value={values["CODE_APPORTEUR"] ?? ''} onChange={(event) => change("CODE_APPORTEUR", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Raison sociale"}</span>
          <input data-testid={"RAISON_SOCIALE"} value={values["RAISON_SOCIALE"] ?? ''} onChange={(event) => change("RAISON_SOCIALE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Nom"}</span>
          <input data-testid={"NOM"} value={values["NOM"] ?? ''} onChange={(event) => change("NOM", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Prénom"}</span>
          <input data-testid={"PRENOM"} value={values["PRENOM"] ?? ''} onChange={(event) => change("PRENOM", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Adresse1"}</span>
          <input data-testid={"ADRESSE1"} value={values["ADRESSE1"] ?? ''} onChange={(event) => change("ADRESSE1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Adresse2"}</span>
          <input data-testid={"ADRESSE2"} value={values["ADRESSE2"] ?? ''} onChange={(event) => change("ADRESSE2", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Code Postal"}</span>
          <input data-testid={"CODEPOSTAL"} value={values["CODEPOSTAL"] ?? ''} onChange={(event) => change("CODEPOSTAL", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Ville"}</span>
          <input data-testid={"VILLE"} value={values["VILLE"] ?? ''} onChange={(event) => change("VILLE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Texte entête"}</span>
          <input data-testid={"TEXTE_ENTETE"} value={values["TEXTE_ENTETE"] ?? ''} onChange={(event) => change("TEXTE_ENTETE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Texte de pied"}</span>
          <input data-testid={"TEXTE_PIED"} value={values["TEXTE_PIED"] ?? ''} onChange={(event) => change("TEXTE_PIED", event.target.value)} />
        </label>
        <label className="field">
          <span>{"N° Contrat"}</span>
          <input data-testid={"NUMC"} value={values["NUMC"] ?? ''} onChange={(event) => change("NUMC", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Taux T.V.A 1"}</span>
          <input data-testid={"TVA_TAUX_1"} value={values["TVA_TAUX_1"] ?? ''} onChange={(event) => change("TVA_TAUX_1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant H.T 1"}</span>
          <input data-testid={"MONTANT_HT_1"} value={values["MONTANT_HT_1"] ?? ''} onChange={(event) => change("MONTANT_HT_1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant T.T.C 1"}</span>
          <input data-testid={"MONTANT_TTC_1"} value={values["MONTANT_TTC_1"] ?? ''} onChange={(event) => change("MONTANT_TTC_1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant H.T"}</span>
          <input data-testid={"MONTANT_HT"} value={values["MONTANT_HT"] ?? ''} onChange={(event) => change("MONTANT_HT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant T.V.A 1"}</span>
          <input data-testid={"MONTANT_TVA_1"} value={values["MONTANT_TVA_1"] ?? ''} onChange={(event) => change("MONTANT_TVA_1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant T.V.A"}</span>
          <input data-testid={"MONTANT_TVA"} value={values["MONTANT_TVA"] ?? ''} onChange={(event) => change("MONTANT_TVA", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant T.T.C"}</span>
          <input data-testid={"MONTANT_TTC"} value={values["MONTANT_TTC"] ?? ''} onChange={(event) => change("MONTANT_TTC", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Taux T.V.A 2"}</span>
          <input data-testid={"TVA_TAUX_2"} value={values["TVA_TAUX_2"] ?? ''} onChange={(event) => change("TVA_TAUX_2", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Taux T.V.A 3"}</span>
          <input data-testid={"TVA_TAUX_3"} value={values["TVA_TAUX_3"] ?? ''} onChange={(event) => change("TVA_TAUX_3", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Taux T.V.A 4"}</span>
          <input data-testid={"TVA_TAUX_4"} value={values["TVA_TAUX_4"] ?? ''} onChange={(event) => change("TVA_TAUX_4", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Taux T.V.A 5"}</span>
          <input data-testid={"TVA_TAUX_5"} value={values["TVA_TAUX_5"] ?? ''} onChange={(event) => change("TVA_TAUX_5", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Taux T.V.A 6"}</span>
          <input data-testid={"TVA_TAUX_6"} value={values["TVA_TAUX_6"] ?? ''} onChange={(event) => change("TVA_TAUX_6", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Taux T.V.A 7"}</span>
          <input data-testid={"TVA_TAUX_7"} value={values["TVA_TAUX_7"] ?? ''} onChange={(event) => change("TVA_TAUX_7", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Taux T.V.A 8"}</span>
          <input data-testid={"TVA_TAUX_8"} value={values["TVA_TAUX_8"] ?? ''} onChange={(event) => change("TVA_TAUX_8", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Taux T.V.A 9"}</span>
          <input data-testid={"TVA_TAUX_9"} value={values["TVA_TAUX_9"] ?? ''} onChange={(event) => change("TVA_TAUX_9", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Taux T.V.A 10"}</span>
          <input data-testid={"TVA_TAUX_10"} value={values["TVA_TAUX_10"] ?? ''} onChange={(event) => change("TVA_TAUX_10", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant H.T 2"}</span>
          <input data-testid={"MONTANT_HT_2"} value={values["MONTANT_HT_2"] ?? ''} onChange={(event) => change("MONTANT_HT_2", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant H.T 3"}</span>
          <input data-testid={"MONTANT_HT_3"} value={values["MONTANT_HT_3"] ?? ''} onChange={(event) => change("MONTANT_HT_3", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant H.T 4"}</span>
          <input data-testid={"MONTANT_HT_4"} value={values["MONTANT_HT_4"] ?? ''} onChange={(event) => change("MONTANT_HT_4", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant H.T 5"}</span>
          <input data-testid={"MONTANT_HT_5"} value={values["MONTANT_HT_5"] ?? ''} onChange={(event) => change("MONTANT_HT_5", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant H.T 6"}</span>
          <input data-testid={"MONTANT_HT_6"} value={values["MONTANT_HT_6"] ?? ''} onChange={(event) => change("MONTANT_HT_6", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant H.T 7"}</span>
          <input data-testid={"MONTANT_HT_7"} value={values["MONTANT_HT_7"] ?? ''} onChange={(event) => change("MONTANT_HT_7", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant H.T 8"}</span>
          <input data-testid={"MONTANT_HT_8"} value={values["MONTANT_HT_8"] ?? ''} onChange={(event) => change("MONTANT_HT_8", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant H.T 9"}</span>
          <input data-testid={"MONTANT_HT_9"} value={values["MONTANT_HT_9"] ?? ''} onChange={(event) => change("MONTANT_HT_9", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant H.T 10"}</span>
          <input data-testid={"MONTANT_HT_10"} value={values["MONTANT_HT_10"] ?? ''} onChange={(event) => change("MONTANT_HT_10", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant T.V.A 2"}</span>
          <input data-testid={"MONTANT_TVA_2"} value={values["MONTANT_TVA_2"] ?? ''} onChange={(event) => change("MONTANT_TVA_2", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant T.V.A 3"}</span>
          <input data-testid={"MONTANT_TVA_3"} value={values["MONTANT_TVA_3"] ?? ''} onChange={(event) => change("MONTANT_TVA_3", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant T.V.A 4"}</span>
          <input data-testid={"MONTANT_TVA_4"} value={values["MONTANT_TVA_4"] ?? ''} onChange={(event) => change("MONTANT_TVA_4", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant T.V.A 5"}</span>
          <input data-testid={"MONTANT_TVA_5"} value={values["MONTANT_TVA_5"] ?? ''} onChange={(event) => change("MONTANT_TVA_5", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant T.V.A 6"}</span>
          <input data-testid={"MONTANT_TVA_6"} value={values["MONTANT_TVA_6"] ?? ''} onChange={(event) => change("MONTANT_TVA_6", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant T.V.A 7"}</span>
          <input data-testid={"MONTANT_TVA_7"} value={values["MONTANT_TVA_7"] ?? ''} onChange={(event) => change("MONTANT_TVA_7", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant T.V.A 8"}</span>
          <input data-testid={"MONTANT_TVA_8"} value={values["MONTANT_TVA_8"] ?? ''} onChange={(event) => change("MONTANT_TVA_8", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant T.V.A 9"}</span>
          <input data-testid={"MONTANT_TVA_9"} value={values["MONTANT_TVA_9"] ?? ''} onChange={(event) => change("MONTANT_TVA_9", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant T.V.A 10"}</span>
          <input data-testid={"MONTANT_TVA_10"} value={values["MONTANT_TVA_10"] ?? ''} onChange={(event) => change("MONTANT_TVA_10", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant T.T.C 2"}</span>
          <input data-testid={"MONTANT_TTC_2"} value={values["MONTANT_TTC_2"] ?? ''} onChange={(event) => change("MONTANT_TTC_2", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant T.T.C 3"}</span>
          <input data-testid={"MONTANT_TTC_3"} value={values["MONTANT_TTC_3"] ?? ''} onChange={(event) => change("MONTANT_TTC_3", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant T.T.C 4"}</span>
          <input data-testid={"MONTANT_TTC_4"} value={values["MONTANT_TTC_4"] ?? ''} onChange={(event) => change("MONTANT_TTC_4", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant T.T.C 5"}</span>
          <input data-testid={"MONTANT_TTC_5"} value={values["MONTANT_TTC_5"] ?? ''} onChange={(event) => change("MONTANT_TTC_5", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant T.T.C 6"}</span>
          <input data-testid={"MONTANT_TTC_6"} value={values["MONTANT_TTC_6"] ?? ''} onChange={(event) => change("MONTANT_TTC_6", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant T.T.C 7"}</span>
          <input data-testid={"MONTANT_TTC_7"} value={values["MONTANT_TTC_7"] ?? ''} onChange={(event) => change("MONTANT_TTC_7", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant T.T.C 8"}</span>
          <input data-testid={"MONTANT_TTC_8"} value={values["MONTANT_TTC_8"] ?? ''} onChange={(event) => change("MONTANT_TTC_8", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant T.T.C 9"}</span>
          <input data-testid={"MONTANT_TTC_9"} value={values["MONTANT_TTC_9"] ?? ''} onChange={(event) => change("MONTANT_TTC_9", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant T.T.C 10"}</span>
          <input data-testid={"MONTANT_TTC_10"} value={values["MONTANT_TTC_10"] ?? ''} onChange={(event) => change("MONTANT_TTC_10", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"EXPORTE_EN_COMPTA"} checked={values["EXPORTE_EN_COMPTA"] === 'true'} onChange={(event) => change("EXPORTE_EN_COMPTA", String(event.target.checked))} />
          {"Exportée en compta facturation"}
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"PAYEE"} checked={values["PAYEE"] === 'true'} onChange={(event) => change("PAYEE", String(event.target.checked))} />
          {"Payée"}
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"EXPORTE_EN_COMPTA_REGLEMENT"} checked={values["EXPORTE_EN_COMPTA_REGLEMENT"] === 'true'} onChange={(event) => change("EXPORTE_EN_COMPTA_REGLEMENT", String(event.target.checked))} />
          {"Exportée en compta règlement"}
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"DESTINATION_GROUPEMENT"} checked={values["DESTINATION_GROUPEMENT"] === 'true'} onChange={(event) => change("DESTINATION_GROUPEMENT", String(event.target.checked))} />
          {"Dest. Groupement"}
        </label>
        <label className="field">
          <span>{"Date règlement"}</span>
          <input data-testid={"DATE_REGLEMENT"} value={values["DATE_REGLEMENT"] ?? ''} onChange={(event) => change("DATE_REGLEMENT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Mode règl."}</span>
          <input data-testid={"MODE_REGLEMENT"} value={values["MODE_REGLEMENT"] ?? ''} onChange={(event) => change("MODE_REGLEMENT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"TITRE"}</span>
          <input data-testid={"TITRE"} value={values["TITRE"] ?? ''} onChange={(event) => change("TITRE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Site d'apport"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"IDSITES_DISTILLERIES"} value={values["IDSITES_DISTILLERIES"] ?? ''} onChange={(event) => change("IDSITES_DISTILLERIES", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Sélecteur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Sel_Campagne"} value={values["Sel_Campagne"] ?? ''} onChange={(event) => change("Sel_Campagne", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Sélecteur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Sel_Type"} value={values["Sel_Type"] ?? ''} onChange={(event) => change("Sel_Type", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Somme"}</span>
          <input data-testid={"Colonne1"} value={values["Colonne1"] ?? ''} onChange={(event) => change("Colonne1", event.target.value)} />
        </label>
      </form>
      {Object.entries(lists)
        .filter(([, rows]) => rows.length > 0)
        .map(([path, rows]) => (
          <table key={path} className="table">
            <caption>{path}</caption>
            <thead>
              <tr>
                {Object.keys(rows[0]).map((key) => (
                  <th key={key}>{key}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, index) => (
                <tr key={index}>
                  {Object.keys(rows[0]).map((key) => (
                    <td key={key}>{String(row[key] ?? '')}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        ))}
      <div className="actions">
        <button type="button" data-testid={"Edition_de_la_liste"} onClick={() => void editionDeLaListe()}>
          {"bouton « Imprimer (Ctrl+P) » › Edition de la liste"}
        </button>
        <button type="button" data-testid={"Edition_des_préfactures"} onClick={() => void editionDesPrefactures()}>
          {"bouton « Imprimer (Ctrl+P) » › Edition des préfactures"}
        </button>
        <button type="button" data-testid={"Edition_des_factures"} onClick={() => void editionDesFactures()}>
          {"bouton « Imprimer (Ctrl+P) » › Edition des factures"}
        </button>
        <button type="button" data-testid={"Réédition_des_factures"} onClick={() => void reeditionDesFactures()}>
          {"bouton « Imprimer (Ctrl+P) » › Réédition des factures"}
        </button>
        <button type="button" data-testid={"Nouveau"} onClick={() => void nouveauInser()}>
          {"Nouveau (Inser)"}
        </button>
        <button type="button" data-testid={"Modifier"} onClick={() => void modifierCtrlM()}>
          {"Modifier (Ctrl+M)"}
        </button>
        <button type="button" data-testid={"Supprimer"} onClick={() => void supprimerSuppr()}>
          {"Supprimer (Suppr)"}
        </button>
        <button type="button" data-testid={"Imprimer"} onClick={() => void imprimerCtrlP()}>
          {"Imprimer (Ctrl+P)"}
        </button>
        <button type="button" data-testid={"BtnGarder"} onClick={() => void garderCtrlG()}>
          {"Garder (Ctrl+G)"}
        </button>
        <button type="button" data-testid={"Btn_Fermer_Plan1"} onClick={() => void fermerAction()}>
          {"Fermer"}
        </button>
        <button type="button" data-testid={"Consulte"} onClick={() => void consulter()}>
          {"Consulter"}
        </button>
        <button type="button" data-testid={"BtnToutVoir"} onClick={() => void toutVoir()}>
          {"Tout Voir"}
        </button>
        <button type="button" data-testid={"BtnOK"} onClick={() => void selectionner()}>
          {"Sélectionner"}
        </button>
      </div>
      {message && <p className="message">{message}</p>}
    </section>
  );
}
