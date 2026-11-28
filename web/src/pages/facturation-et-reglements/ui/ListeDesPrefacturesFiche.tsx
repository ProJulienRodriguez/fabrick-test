import { useEffect, useState } from 'react';
import { sysParamsValeursGateway } from '../../../entities/sys-params-valeurs';
import { societeGateway } from '../../../entities/societe';
import { sysParamsDefinitionsGateway } from '../../../entities/sys-params-definitions';
import { sysCompteurJDBGateway } from '../../../entities/sys-compteurjdb';
import { useGateway } from '../../../shared/di';
import { fermer, navigate } from '../../../shared/router';
import { Dialogue } from '../../../shared/ui';

/**
 * Écran d'origine Fiche_PREFACTURES_ENTETES (« Fiche préfacture »), lot L8 — Facturation et règlements.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function ListeDesPrefacturesFiche() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');
  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));
  const sysParamsValeurs = useGateway(sysParamsValeursGateway);
  const societe = useGateway(societeGateway);
  const sysParamsDefinitions = useGateway(sysParamsDefinitionsGateway);
  const sysCompteurJDB = useGateway(sysCompteurJDBGateway);
  // Lignes lues à l'ouverture, par chemin d'API.
  const [lists, setLists] = useState<Record<string, Array<Record<string, unknown>>>>({});

  useEffect(() => {
    const sources: Array<[string, () => Promise<unknown[]>]> = [["/sys_params_valeurs", () => sysParamsValeurs.list()], ["/societe", () => societe.list()], ["/sys_params_definitions", () => sysParamsDefinitions.list()], ["/sys_compteurjdb", () => sysCompteurJDB.list()]];
    for (const [path, load] of sources) {
      load()
        .then((found) => setLists((current) => ({ ...current, [path]: found as Array<Record<string, unknown>> })))
        .catch((cause: Error) => setMessage(cause.message));
    }
  }, []);

  async function cpEtVille() {
    setMessage("« CP et Ville : » : à réaliser.");
  }

  async function actualiserLaTva() {
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R1] si PAS (:m_TYPE DANS (::nTypeFacture_Collecte, ::nTypeFacture_Apport, ::nTypeFacture_Manuel, ::nTypeFacture_Regroupement)) → le message « Type de préfacture non renseigné » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R2] si :m_CAMPAGNE = 0 → le message « Campagne non renseignée » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R3] si PAS datevalide(:m_DATE_PREFACTURE) → le message « Date de préfacture non renseignée » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R4] si :m_IDAPPORTEURS = 0 → le message « Apporteur non renseigné » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R5] si :tTab_Prefactures_Lignes..Occurrence = 0 → le message « Aucune ligne de produit dans la préfacture » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R6] si PAS (:Est_Facture()) ET PAS bOK → le message « Les taux de TVA de la préfacture ne sont pas à jour, veuillez recalculer la TVA » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R7] si :MONTANT_TTC = 0 → le message « Montant TTC à 0 » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R8] si :m_IDPREFACTURES_ENTETES < 1 ET :m_TYPE = ::nTypeFacture_Collecte ET :m_MONTANT_COLLECTE > 0 ET :m_MONTANT_COLLECTE <> :m_MONTANT_HT → le message « Montant HT ([:m_MONTANT_HT]) différent du montant collecte ([:m_MONTANT_COLLECTE]) » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R9] si :m_IDPREFACTURES_ENTETES < 1 ET :m_TYPE = ::nTypeFacture_Collecte ET :m_IDPREFACTURES_ENTETES_COLLECTE > 0 → le message « La collecte a déjà générée une préfacture » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R10] si PAS (:m_IDPREFACTURES_ENTETES < 1) ET :Est_Facture() = Faux ET HLitRecherchePremier(FACTURES_ENTETES, IDPREFACTURES_ENTETES, :m_IDPREFACTURES_ENTETES) → le message « La préfacture a déjà été facturée » est affiché
    // À reprendre : appel MaPrefacture:Calcule_Prefacture
    // À reprendre : appel Affiche_Objet
    setMessage("« Actualiser la TVA » : à réaliser.");
  }

  async function editionPrefacture() {
    // Règle d'origine : [Fiche_PREFACTURES_ENTETES/Valide_Prefacture/R1] si PAS FeuxTricolores.Controle_Feux(Faux, Faux) → `Valide_Prefacture` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R1] si PAS (:m_TYPE DANS (::nTypeFacture_Collecte, ::nTypeFacture_Apport, ::nTypeFacture_Manuel, ::nTypeFacture_Regroupement)) → le message « Type de préfacture non renseigné » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R2] si :m_CAMPAGNE = 0 → le message « Campagne non renseignée » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R3] si PAS datevalide(:m_DATE_PREFACTURE) → le message « Date de préfacture non renseignée » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R4] si :m_IDAPPORTEURS = 0 → le message « Apporteur non renseigné » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R5] si :tTab_Prefactures_Lignes..Occurrence = 0 → le message « Aucune ligne de produit dans la préfacture » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R6] si PAS (:Est_Facture()) ET PAS bOK → le message « Les taux de TVA de la préfacture ne sont pas à jour, veuillez recalculer la TVA » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R7] si :MONTANT_TTC = 0 → le message « Montant TTC à 0 » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R8] si :m_IDPREFACTURES_ENTETES < 1 ET :m_TYPE = ::nTypeFacture_Collecte ET :m_MONTANT_COLLECTE > 0 ET :m_MONTANT_COLLECTE <> :m_MONTANT_HT → le message « Montant HT ([:m_MONTANT_HT]) différent du montant collecte ([:m_MONTANT_COLLECTE]) » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R9] si :m_IDPREFACTURES_ENTETES < 1 ET :m_TYPE = ::nTypeFacture_Collecte ET :m_IDPREFACTURES_ENTETES_COLLECTE > 0 → le message « La collecte a déjà générée une préfacture » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R10] si PAS (:m_IDPREFACTURES_ENTETES < 1) ET :Est_Facture() = Faux ET HLitRecherchePremier(FACTURES_ENTETES, IDPREFACTURES_ENTETES, :m_IDPREFACTURES_ENTETES) → le message « La préfacture a déjà été facturée » est affiché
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
    // À reprendre : appel Valide_Prefacture
    // À reprendre : appel MaPrefacture:Lance_Edition
    navigate("detail-des-messages");
  }

  async function editionFacture() {
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R1] si PAS (:m_TYPE DANS (::nTypeFacture_Collecte, ::nTypeFacture_Apport, ::nTypeFacture_Manuel, ::nTypeFacture_Regroupement)) → le message « Type de préfacture non renseigné » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R2] si :m_CAMPAGNE = 0 → le message « Campagne non renseignée » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R3] si PAS datevalide(:m_DATE_PREFACTURE) → le message « Date de préfacture non renseignée » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R4] si :m_IDAPPORTEURS = 0 → le message « Apporteur non renseigné » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R5] si :tTab_Prefactures_Lignes..Occurrence = 0 → le message « Aucune ligne de produit dans la préfacture » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R6] si PAS (:Est_Facture()) ET PAS bOK → le message « Les taux de TVA de la préfacture ne sont pas à jour, veuillez recalculer la TVA » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R7] si :MONTANT_TTC = 0 → le message « Montant TTC à 0 » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R8] si :m_IDPREFACTURES_ENTETES < 1 ET :m_TYPE = ::nTypeFacture_Collecte ET :m_MONTANT_COLLECTE > 0 ET :m_MONTANT_COLLECTE <> :m_MONTANT_HT → le message « Montant HT ([:m_MONTANT_HT]) différent du montant collecte ([:m_MONTANT_COLLECTE]) » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R9] si :m_IDPREFACTURES_ENTETES < 1 ET :m_TYPE = ::nTypeFacture_Collecte ET :m_IDPREFACTURES_ENTETES_COLLECTE > 0 → le message « La collecte a déjà générée une préfacture » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R10] si PAS (:m_IDPREFACTURES_ENTETES < 1) ET :Est_Facture() = Faux ET HLitRecherchePremier(FACTURES_ENTETES, IDPREFACTURES_ENTETES, :m_IDPREFACTURES_ENTETES) → le message « La préfacture a déjà été facturée » est affiché
    // Règle d'origine : [Fiche_PREFACTURES_ENTETES/Valide_Prefacture/R1] si PAS FeuxTricolores.Controle_Feux(Faux, Faux) → `:Valide_Prefacture` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R1] si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « La famille doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R2] si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « La clé doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R3] si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // Règle d'origine : [Etats/Lance_Edition/R1] si PAS (sReference = "EN_OP_001") ET PAS (sReference = "EN_OP_002") ET PAS (sReference = "EN_OP_003") ET PAS (sReference = "PD_OP_001") ET PAS (sReference = "PD_OP_002") ET PAS (sReference = "PD_OP_003") ET PAS (sReference = "PD_OP_004") ET PAS (sReference = "PD_OP_005") ET PAS (sReference = "SO_OP_001") ET PAS (sReference = "SO_OP_002") ET PAS (sReference = "SO_OP_003") ET PAS (sReference = "AP-TR-001") ET bApercu ET maSelection_etat:sSelectionSQLTotale <> "" ET maSelection_etat:bEtatFichier ET HFiltre(maSelection_etat:sTable, maSelection_etat:sSelectionSQLTotale) = "" → le message « [HErreur] » est affiché
    // Règle d'origine : [Etats/Controle_edition_valide/R1] si (sReference = "AP_LC_005" OU sReference = "FA_IF_001" OU sReference = "FA_IF_002") ET Apports_Procedures.Apports_GP_Caves_nonRepartis(maGestionFeux) > 0 → `Controle_edition_valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Etats/Remplir_Selection_Impression/R1] si PAS (bOk) → le message « Référence : [sReference] inconnue ! » est affiché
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
    // Règle d'origine : [Cl_Prefacture_Entete/Charge_Prefacture/R1] si bBloqueOp ET PAS bLectureOK → `MaPrefacture:Charge_Prefacture` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Cl_Prefacture_Entete/Charge_Prefacture/R2] si PAS (bBloqueOp) ET PAS HLitRecherchePremier(PREFACTURES_ENTETES, IDPREFACTURES_ENTETES, nIDPREFACTURES_ENTETES) → `MaPrefacture:Charge_Prefacture` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : création FACTURES_ENTETES (ligne ou valeurs à déterminer)
    // À reprendre : modification EMAILING_ENTETE (ligne ou valeurs à déterminer)
    // À reprendre : modification SYS_PARAMS_VALEURS (ligne ou valeurs à déterminer)
    // À reprendre : création SYS_PARAMS_VALEURS (ligne ou valeurs à déterminer)
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue erreur
    // À reprendre : dialogue Info
    // À reprendre : dialogue Dialogue
    // À reprendre : dialogue info
    // À reprendre : dialogue avertissement
    // À reprendre : dialogue Avertissement
    // À reprendre : appel MaPrefacture:Controle_Prefacture
    // À reprendre : appel FeuxTricolores.Controle_Feux
    // À reprendre : appel Actualiser_Feux
    // À reprendre : appel MaPrefacture:Genere_Facture
    // À reprendre : appel RADAffiche
    navigate("detail-des-messages");
  }

  async function ajouter() {
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R1] si PAS (:m_TYPE DANS (::nTypeFacture_Collecte, ::nTypeFacture_Apport, ::nTypeFacture_Manuel, ::nTypeFacture_Regroupement)) → le message « Type de préfacture non renseigné » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R2] si :m_CAMPAGNE = 0 → le message « Campagne non renseignée » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R3] si PAS datevalide(:m_DATE_PREFACTURE) → le message « Date de préfacture non renseignée » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R4] si :m_IDAPPORTEURS = 0 → le message « Apporteur non renseigné » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R5] si :tTab_Prefactures_Lignes..Occurrence = 0 → le message « Aucune ligne de produit dans la préfacture » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R6] si PAS (:Est_Facture()) ET PAS bOK → le message « Les taux de TVA de la préfacture ne sont pas à jour, veuillez recalculer la TVA » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R7] si :MONTANT_TTC = 0 → le message « Montant TTC à 0 » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R8] si :m_IDPREFACTURES_ENTETES < 1 ET :m_TYPE = ::nTypeFacture_Collecte ET :m_MONTANT_COLLECTE > 0 ET :m_MONTANT_COLLECTE <> :m_MONTANT_HT → le message « Montant HT ([:m_MONTANT_HT]) différent du montant collecte ([:m_MONTANT_COLLECTE]) » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R9] si :m_IDPREFACTURES_ENTETES < 1 ET :m_TYPE = ::nTypeFacture_Collecte ET :m_IDPREFACTURES_ENTETES_COLLECTE > 0 → le message « La collecte a déjà générée une préfacture » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R10] si PAS (:m_IDPREFACTURES_ENTETES < 1) ET :Est_Facture() = Faux ET HLitRecherchePremier(FACTURES_ENTETES, IDPREFACTURES_ENTETES, :m_IDPREFACTURES_ENTETES) → le message « La préfacture a déjà été facturée » est affiché
    // À reprendre : appel Ajouter_Ligne_Prefacture
    navigate("liste-des-produits-de-paiement");
  }

  async function enlever() {
    // Règle d'origine : [Cl_Prefacture_Entete/Supprime_Ligne_Prefacture/R1] si :Est_Facture() → `MaPrefacture:Supprime_Ligne_Prefacture` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Cl_Prefacture_Entete/Supprime_Ligne_Prefacture/R2] si PAS (tableaucherche(:tTab_Prefactures_Lignes, tcLinéairePremier, "m_IDPREFACTURES_LIGNES", nIDPREFACTURES_LIGNES) > 0) → `MaPrefacture:Supprime_Ligne_Prefacture` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R1] si PAS (:m_TYPE DANS (::nTypeFacture_Collecte, ::nTypeFacture_Apport, ::nTypeFacture_Manuel, ::nTypeFacture_Regroupement)) → le message « Type de préfacture non renseigné » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R2] si :m_CAMPAGNE = 0 → le message « Campagne non renseignée » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R3] si PAS datevalide(:m_DATE_PREFACTURE) → le message « Date de préfacture non renseignée » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R4] si :m_IDAPPORTEURS = 0 → le message « Apporteur non renseigné » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R5] si :tTab_Prefactures_Lignes..Occurrence = 0 → le message « Aucune ligne de produit dans la préfacture » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R6] si PAS (:Est_Facture()) ET PAS bOK → le message « Les taux de TVA de la préfacture ne sont pas à jour, veuillez recalculer la TVA » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R7] si :MONTANT_TTC = 0 → le message « Montant TTC à 0 » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R8] si :m_IDPREFACTURES_ENTETES < 1 ET :m_TYPE = ::nTypeFacture_Collecte ET :m_MONTANT_COLLECTE > 0 ET :m_MONTANT_COLLECTE <> :m_MONTANT_HT → le message « Montant HT ([:m_MONTANT_HT]) différent du montant collecte ([:m_MONTANT_COLLECTE]) » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R9] si :m_IDPREFACTURES_ENTETES < 1 ET :m_TYPE = ::nTypeFacture_Collecte ET :m_IDPREFACTURES_ENTETES_COLLECTE > 0 → le message « La collecte a déjà générée une préfacture » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R10] si PAS (:m_IDPREFACTURES_ENTETES < 1) ET :Est_Facture() = Faux ET HLitRecherchePremier(FACTURES_ENTETES, IDPREFACTURES_ENTETES, :m_IDPREFACTURES_ENTETES) → le message « La préfacture a déjà été facturée » est affiché
    // À reprendre : appel Supprimer_Ligne_Facture
    setMessage("« Enlever » : à réaliser.");
  }

  async function btnDetail() {
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R1] si PAS (:m_TYPE DANS (::nTypeFacture_Collecte, ::nTypeFacture_Apport, ::nTypeFacture_Manuel, ::nTypeFacture_Regroupement)) → le message « Type de préfacture non renseigné » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R2] si :m_CAMPAGNE = 0 → le message « Campagne non renseignée » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R3] si PAS datevalide(:m_DATE_PREFACTURE) → le message « Date de préfacture non renseignée » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R4] si :m_IDAPPORTEURS = 0 → le message « Apporteur non renseigné » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R5] si :tTab_Prefactures_Lignes..Occurrence = 0 → le message « Aucune ligne de produit dans la préfacture » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R6] si PAS (:Est_Facture()) ET PAS bOK → le message « Les taux de TVA de la préfacture ne sont pas à jour, veuillez recalculer la TVA » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R7] si :MONTANT_TTC = 0 → le message « Montant TTC à 0 » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R8] si :m_IDPREFACTURES_ENTETES < 1 ET :m_TYPE = ::nTypeFacture_Collecte ET :m_MONTANT_COLLECTE > 0 ET :m_MONTANT_COLLECTE <> :m_MONTANT_HT → le message « Montant HT ([:m_MONTANT_HT]) différent du montant collecte ([:m_MONTANT_COLLECTE]) » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R9] si :m_IDPREFACTURES_ENTETES < 1 ET :m_TYPE = ::nTypeFacture_Collecte ET :m_IDPREFACTURES_ENTETES_COLLECTE > 0 → le message « La collecte a déjà générée une préfacture » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R10] si PAS (:m_IDPREFACTURES_ENTETES < 1) ET :Est_Facture() = Faux ET HLitRecherchePremier(FACTURES_ENTETES, IDPREFACTURES_ENTETES, :m_IDPREFACTURES_ENTETES) → le message « La préfacture a déjà été facturée » est affiché
    // À reprendre : appel controles_champs
    // À reprendre : appel maGestionFeux:AfficheDetail
    // À reprendre : appel Gerer_Allumage_Feux
    navigate("detail-des-messages");
  }

  async function actualiser() {
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R1] si PAS (:m_TYPE DANS (::nTypeFacture_Collecte, ::nTypeFacture_Apport, ::nTypeFacture_Manuel, ::nTypeFacture_Regroupement)) → le message « Type de préfacture non renseigné » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R2] si :m_CAMPAGNE = 0 → le message « Campagne non renseignée » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R3] si PAS datevalide(:m_DATE_PREFACTURE) → le message « Date de préfacture non renseignée » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R4] si :m_IDAPPORTEURS = 0 → le message « Apporteur non renseigné » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R5] si :tTab_Prefactures_Lignes..Occurrence = 0 → le message « Aucune ligne de produit dans la préfacture » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R6] si PAS (:Est_Facture()) ET PAS bOK → le message « Les taux de TVA de la préfacture ne sont pas à jour, veuillez recalculer la TVA » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R7] si :MONTANT_TTC = 0 → le message « Montant TTC à 0 » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R8] si :m_IDPREFACTURES_ENTETES < 1 ET :m_TYPE = ::nTypeFacture_Collecte ET :m_MONTANT_COLLECTE > 0 ET :m_MONTANT_COLLECTE <> :m_MONTANT_HT → le message « Montant HT ([:m_MONTANT_HT]) différent du montant collecte ([:m_MONTANT_COLLECTE]) » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R9] si :m_IDPREFACTURES_ENTETES < 1 ET :m_TYPE = ::nTypeFacture_Collecte ET :m_IDPREFACTURES_ENTETES_COLLECTE > 0 → le message « La collecte a déjà générée une préfacture » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R10] si PAS (:m_IDPREFACTURES_ENTETES < 1) ET :Est_Facture() = Faux ET HLitRecherchePremier(FACTURES_ENTETES, IDPREFACTURES_ENTETES, :m_IDPREFACTURES_ENTETES) → le message « La préfacture a déjà été facturée » est affiché
    // À reprendre : appel Actualiser_Feux
    setMessage("« Actualiser » : à réaliser.");
  }

  async function deverrouillerLesErreursBloquantes() {
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R1] si PAS (:m_TYPE DANS (::nTypeFacture_Collecte, ::nTypeFacture_Apport, ::nTypeFacture_Manuel, ::nTypeFacture_Regroupement)) → le message « Type de préfacture non renseigné » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R2] si :m_CAMPAGNE = 0 → le message « Campagne non renseignée » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R3] si PAS datevalide(:m_DATE_PREFACTURE) → le message « Date de préfacture non renseignée » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R4] si :m_IDAPPORTEURS = 0 → le message « Apporteur non renseigné » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R5] si :tTab_Prefactures_Lignes..Occurrence = 0 → le message « Aucune ligne de produit dans la préfacture » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R6] si PAS (:Est_Facture()) ET PAS bOK → le message « Les taux de TVA de la préfacture ne sont pas à jour, veuillez recalculer la TVA » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R7] si :MONTANT_TTC = 0 → le message « Montant TTC à 0 » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R8] si :m_IDPREFACTURES_ENTETES < 1 ET :m_TYPE = ::nTypeFacture_Collecte ET :m_MONTANT_COLLECTE > 0 ET :m_MONTANT_COLLECTE <> :m_MONTANT_HT → le message « Montant HT ([:m_MONTANT_HT]) différent du montant collecte ([:m_MONTANT_COLLECTE]) » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R9] si :m_IDPREFACTURES_ENTETES < 1 ET :m_TYPE = ::nTypeFacture_Collecte ET :m_IDPREFACTURES_ENTETES_COLLECTE > 0 → le message « La collecte a déjà générée une préfacture » est affiché
    // Règle d'origine : [Cl_Prefacture_Entete/Controle_Prefacture/R10] si PAS (:m_IDPREFACTURES_ENTETES < 1) ET :Est_Facture() = Faux ET HLitRecherchePremier(FACTURES_ENTETES, IDPREFACTURES_ENTETES, :m_IDPREFACTURES_ENTETES) → le message « La préfacture a déjà été facturée » est affiché
    // À reprendre : appel controles_champs
    // À reprendre : appel maGestionFeux:Debloquer_TousFeuxRouge
    // À reprendre : appel Gerer_Allumage_Feux
    setMessage("« Déverrouiller les erreurs bloquantes » : à réaliser.");
  }

  async function bouton() {
    // À reprendre : appel Applique_Numero_Ligne
    setMessage("« Bouton » : à réaliser.");
  }

  async function bouton2() {
    // À reprendre : appel Applique_Numero_Ligne
    setMessage("« Bouton » : à réaliser.");
  }

  async function premier() {
    // À reprendre : appel Premier
    setMessage("« Premier » : à réaliser.");
  }

  async function precedent() {
    // À reprendre : appel Precedent
    setMessage("« Precedent » : à réaliser.");
  }

  async function imprimer() {
    // À reprendre : dialogue info
    // À reprendre : appel RADImprime
    setMessage("« Imprimer » : à réaliser.");
  }

  async function suivant() {
    // À reprendre : appel Suivant
    setMessage("« Suivant » : à réaliser.");
  }

  async function dernier() {
    // À reprendre : appel Dernier
    setMessage("« Dernier » : à réaliser.");
  }

  async function nouveauIns() {
    // À reprendre : appel Validation_Creation_Cascade
    setMessage("« Nouveau (Ins.) » : à réaliser.");
  }

  async function fermerAction() {
    // À reprendre : appel Annulation
    setMessage("« Fermer » : à réaliser.");
  }

  async function okF5() {
    // À reprendre : appel Validation
    setMessage("« OK (F5) » : à réaliser.");
  }

  async function modifierCtrlM() {
    // Règle d'origine : [BDD/Bloque_Enregistrement/R1] si HNumEnr(sTable) > 0 ET HErreurBlocage() ET PAS (bBlocageObligatoire) → `Bloque_Enregistrement` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [BDD/Bloque_Enregistrement/R2] si HNumEnr(sTable) > 0 ET PAS (HEtat() = hEtatActif) → `Bloque_Enregistrement` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [CWDManipFic/bLitEnrEnCours/R1] si :m_nNumEnr = 0 ET :m_nNumContexte = 0 → `:m_clFic:bLitEnrEnCours` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [CWDManipFic/bLitEnrEnCours/R2] si :m_nNumEnr = hNumEnrInvalide → `:m_clFic:bLitEnrEnCours` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [CWDManipFic/bLitEnrEnCours/R3] si {:m_sNomFichier, indfichier}..Type = hFichierNormal ET :m_nNumEnr = 0 → `:m_clFic:bLitEnrEnCours` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [CWDManipFic/bLitEnrEnCours/R4] si PAS ({:m_sNomFichier, indfichier}..Type = hFichierNormal) ET :m_nNumContexte = 0 → `:m_clFic:bLitEnrEnCours` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : dialogue info
    // À reprendre : appel Modifier
    setMessage("« Modifier (Ctrl+M) » : à réaliser.");
  }

  return (
    <Dialogue titre={"Fiche préfacture"} onFermer={fermer} actions={null}>
    <section className="screen" data-ecran={"Fiche_PREFACTURES_ENTETES"}>
      <h1>{"Fiche préfacture"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"N° préfacture :"}</span>
          <input data-testid={"NUM_PREFACTURE"} value={values["NUM_PREFACTURE"] ?? ''} onChange={(event) => change("NUM_PREFACTURE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Date préfacture:"}</span>
          <input data-testid={"DATE_PREFACTURE"} value={values["DATE_PREFACTURE"] ?? ''} onChange={(event) => change("DATE_PREFACTURE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Numéro facture :"}</span>
          <input data-testid={"NUM_FACTURE"} value={values["NUM_FACTURE"] ?? ''} onChange={(event) => change("NUM_FACTURE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Date facture :"}</span>
          <input data-testid={"DATE_FACTURE"} value={values["DATE_FACTURE"] ?? ''} onChange={(event) => change("DATE_FACTURE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"N° ligne"}</span>
          <input data-testid={"NUM_LIGNE"} value={values["NUM_LIGNE"] ?? ''} onChange={(event) => change("NUM_LIGNE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Produit"}</span>
          <input data-testid={"LIBELLE_PRODUITS_PAIEMENT"} value={values["LIBELLE_PRODUITS_PAIEMENT"] ?? ''} onChange={(event) => change("LIBELLE_PRODUITS_PAIEMENT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Qté"}</span>
          <input data-testid={"QTE"} value={values["QTE"] ?? ''} onChange={(event) => change("QTE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Degré"}</span>
          <input data-testid={"DEGRE"} value={values["DEGRE"] ?? ''} onChange={(event) => change("DEGRE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool pur"}</span>
          <input data-testid={"ALCP"} value={values["ALCP"] ?? ''} onChange={(event) => change("ALCP", event.target.value)} />
        </label>
        <label className="field">
          <span>{"TVA (*)"}</span>
          <input data-testid={"TVA_TAUX"} value={values["TVA_TAUX"] ?? ''} onChange={(event) => change("TVA_TAUX", event.target.value)} />
        </label>
        <label className="field">
          <span>{"P.U. H.T."}</span>
          <input data-testid={"PU"} value={values["PU"] ?? ''} onChange={(event) => change("PU", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant H.T."}</span>
          <input data-testid={"PN"} value={values["PN"] ?? ''} onChange={(event) => change("PN", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDPRODUITS_PAIEMENT"}</span>
          <input data-testid={"IDPRODUITS_PAIEMENT"} value={values["IDPRODUITS_PAIEMENT"] ?? ''} onChange={(event) => change("IDPRODUITS_PAIEMENT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDPREFACTURES_LIGNES"}</span>
          <input data-testid={"IDPREFACTURES_LIGNES"} value={values["IDPREFACTURES_LIGNES"] ?? ''} onChange={(event) => change("IDPREFACTURES_LIGNES", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Nom :"}</span>
          <input data-testid={"NOM"} value={values["NOM"] ?? ''} onChange={(event) => change("NOM", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Prénom :"}</span>
          <input data-testid={"PRENOM"} value={values["PRENOM"] ?? ''} onChange={(event) => change("PRENOM", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Adresse1 :"}</span>
          <input data-testid={"ADRESSE1"} value={values["ADRESSE1"] ?? ''} onChange={(event) => change("ADRESSE1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Adresse2 :"}</span>
          <input data-testid={"ADRESSE2"} value={values["ADRESSE2"] ?? ''} onChange={(event) => change("ADRESSE2", event.target.value)} />
        </label>
        <label className="field">
          <span>{"COMBO_ZCODESPOSTAUX"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"COMBO_ZCODESPOSTAUX"} value={values["COMBO_ZCODESPOSTAUX"] ?? ''} onChange={(event) => change("COMBO_ZCODESPOSTAUX", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"SAI_CODEPOSTAL"}</span>
          <input data-testid={"SAI_CODEPOSTAL"} value={values["SAI_CODEPOSTAL"] ?? ''} onChange={(event) => change("SAI_CODEPOSTAL", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Entête"}</span>
          <input data-testid={"TEXTE_ENTETE"} value={values["TEXTE_ENTETE"] ?? ''} onChange={(event) => change("TEXTE_ENTETE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant H.T :"}</span>
          <input data-testid={"MONTANT_HT"} value={values["MONTANT_HT"] ?? ''} onChange={(event) => change("MONTANT_HT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant T.V.A :"}</span>
          <input data-testid={"MONTANT_TVA"} value={values["MONTANT_TVA"] ?? ''} onChange={(event) => change("MONTANT_TVA", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant T.T.C :"}</span>
          <input data-testid={"MONTANT_TTC"} value={values["MONTANT_TTC"] ?? ''} onChange={(event) => change("MONTANT_TTC", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"ASSUJETTITVA"} checked={values["ASSUJETTITVA"] === 'true'} onChange={(event) => change("ASSUJETTITVA", String(event.target.checked))} />
          {"Interrupteur"}
        </label>
        <label className="field">
          <span>{"Taux"}</span>
          <input data-testid={"TVA_TAUX"} value={values["TVA_TAUX"] ?? ''} onChange={(event) => change("TVA_TAUX", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Hors taxe"}</span>
          <input data-testid={"MONTANT_HT"} value={values["MONTANT_HT"] ?? ''} onChange={(event) => change("MONTANT_HT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"T.V.A"}</span>
          <input data-testid={"MONTANT_TVA"} value={values["MONTANT_TVA"] ?? ''} onChange={(event) => change("MONTANT_TVA", event.target.value)} />
        </label>
        <label className="field">
          <span>{"T.T.C"}</span>
          <input data-testid={"MONTANT_TTC"} value={values["MONTANT_TTC"] ?? ''} onChange={(event) => change("MONTANT_TTC", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Pied"}</span>
          <input data-testid={"TEXTE_PIED"} value={values["TEXTE_PIED"] ?? ''} onChange={(event) => change("TEXTE_PIED", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Date règlement :"}</span>
          <input data-testid={"DATE_REGLEMENT"} value={values["DATE_REGLEMENT"] ?? ''} onChange={(event) => change("DATE_REGLEMENT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Mode règlement :"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"IDMODE_REGLEMENT"} value={values["IDMODE_REGLEMENT"] ?? ''} onChange={(event) => change("IDMODE_REGLEMENT", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Combo_MC"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Combo_MC"} value={values["Combo_MC"] ?? ''} onChange={(event) => change("Combo_MC", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Apporteur :"}</span>
          <input data-testid={"Saisie_MC"} value={values["Saisie_MC"] ?? ''} onChange={(event) => change("Saisie_MC", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"Int_Destination_Groupement"} checked={values["Int_Destination_Groupement"] === 'true'} onChange={(event) => change("Int_Destination_Groupement", String(event.target.checked))} />
          {"Interrupteur"}
        </label>
        <label className="field">
          <span>{"Titre :"}</span>
          <input data-testid={"TITRE"} value={values["TITRE"] ?? ''} onChange={(event) => change("TITRE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Site d'apport :"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Cmb_Site_Apport"} value={values["Cmb_Site_Apport"] ?? ''} onChange={(event) => change("Cmb_Site_Apport", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"FicheMere_DateMaj"}</span>
          <input data-testid={"FicheMere_DateMaj"} value={values["FicheMere_DateMaj"] ?? ''} onChange={(event) => change("FicheMere_DateMaj", event.target.value)} />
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
        <button type="button" data-testid={"BTN_Lien"} onClick={() => void cpEtVille()}>
          {"CP et Ville :"}
        </button>
        <button type="button" data-testid={"Btn_Actualise_TVA"} onClick={() => void actualiserLaTva()}>
          {"Actualiser la TVA"}
        </button>
        <button type="button" data-testid={"Edition_préfacture"} onClick={() => void editionPrefacture()}>
          {"bouton « Edition » › Edition préfacture"}
        </button>
        <button type="button" data-testid={"Edition_facture"} onClick={() => void editionFacture()}>
          {"bouton « Edition » › Edition facture"}
        </button>
        <button type="button" data-testid={"Btn_Ajouter_Ligne"} onClick={() => void ajouter()}>
          {"Ajouter"}
        </button>
        <button type="button" data-testid={"Btn_Enlever_Ligne"} onClick={() => void enlever()}>
          {"Enlever"}
        </button>
        <button type="button" data-testid={"Btn_Detail"} onClick={() => void btnDetail()}>
          {"Btn_Detail"}
        </button>
        <button type="button" data-testid={"Btn_MAJ_Regles_Metiers"} onClick={() => void actualiser()}>
          {"Actualiser"}
        </button>
        <button type="button" data-testid={"Btn_deverouiller"} onClick={() => void deverrouillerLesErreursBloquantes()}>
          {"Déverrouiller les erreurs bloquantes"}
        </button>
        <button type="button" data-testid={"Btn_Down"} onClick={() => void bouton()}>
          {"Bouton"}
        </button>
        <button type="button" data-testid={"Btn_Up"} onClick={() => void bouton2()}>
          {"Bouton"}
        </button>
        <button type="button" data-testid={"Premier"} onClick={() => void premier()}>
          {"Premier"}
        </button>
        <button type="button" data-testid={"Precedent"} onClick={() => void precedent()}>
          {"Precedent"}
        </button>
        <button type="button" data-testid={"Btn_Imprimer_Fiche"} onClick={() => void imprimer()}>
          {"Imprimer"}
        </button>
        <button type="button" data-testid={"Suivant"} onClick={() => void suivant()}>
          {"Suivant"}
        </button>
        <button type="button" data-testid={"Dernier"} onClick={() => void dernier()}>
          {"Dernier"}
        </button>
        <button type="button" data-testid={"Creation_Suivante"} onClick={() => void nouveauIns()}>
          {"Nouveau (Ins.)"}
        </button>
        <button type="button" data-testid={"Btn_Fermer_Plan2"} onClick={() => void fermerAction()}>
          {"Fermer"}
        </button>
        <button type="button" data-testid={"OK"} onClick={() => void okF5()}>
          {"OK (F5)"}
        </button>
        <button type="button" data-testid={"Btn_Modifier"} onClick={() => void modifierCtrlM()}>
          {"Modifier (Ctrl+M)"}
        </button>
      </div>
      {message && <p className="message">{message}</p>}
    </section>
    </Dialogue>
  );
}
