import { useEffect, useState } from 'react';
import { sysParamsValeursGateway } from '../../../entities/sys-params-valeurs';
import { societeGateway } from '../../../entities/societe';
import { sysParamsDefinitionsGateway } from '../../../entities/sys-params-definitions';
import { produitsPaiementGateway } from '../../../entities/produits-paiement';
import { useGateway } from '../../../shared/di';
import { fermer, navigate } from '../../../shared/router';

/**
 * Écran d'origine Fen_Generation_Prefactures (« Génération des préfactures »), lot L8 — Facturation et règlements.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function GenerationDesPrefactures() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');
  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));
  const sysParamsValeurs = useGateway(sysParamsValeursGateway);
  const societe = useGateway(societeGateway);
  const sysParamsDefinitions = useGateway(sysParamsDefinitionsGateway);
  const produitsPaiement = useGateway(produitsPaiementGateway);
  // Lignes lues à l'ouverture, par chemin d'API.
  const [lists, setLists] = useState<Record<string, Array<Record<string, unknown>>>>({});

  useEffect(() => {
    const sources: Array<[string, () => Promise<unknown[]>]> = [["/sys_params_valeurs", () => sysParamsValeurs.list()], ["/societe", () => societe.list()], ["/sys_params_definitions", () => sysParamsDefinitions.list()], ["/produits_paiement", () => produitsPaiement.list()]];
    for (const [path, load] of sources) {
      load()
        .then((found) => setLists((current) => ({ ...current, [path]: found as Array<Record<string, unknown>> })))
        .catch((cause: Error) => setMessage(cause.message));
    }
  }, []);

  async function selectionSurApporteurs() {
    // À reprendre : appel sql.Convertir_FiltreIn_EN_Enumeration
    // À reprendre : appel Menu_APPORTEURS_Modal
    // À reprendre : appel sql.Convertir_Enumeration_EN_FiltreIn
    navigate("liste-des-apporteurs");
  }

  async function visualiser() {
    // Règle d'origine : [Fen_Generation_Prefactures/Charge_Prefactures_Sur_Apports_Groupement/R1] si HNbEnr(sdAPPORTS_Generation_Prefacture) > 0 ET HLitRecherchePremier(sdAPPORTS_Generation_Prefacture, IDTYPE_APPORTEUR, Gestion_Apporteurs.nIDTYPE_APPORTEUR_Individuel) → le message « Apport sur un type d'apporteur individuel. Sélection non valide. » est affiché
    // Règle d'origine : [Fen_Generation_Prefactures/Charge_Prefactures_Sur_Apports_Groupement/R2] si HNbEnr(sdAPPORTS_Generation_Prefacture) > 0 ET bApportSurGroupement ET bApportSurMembreGroupement → le message « Apports sur un type d'apporteur Groupement/Cave et Adhérent groupement/cave. Sélection non valide. » est affiché
    // Règle d'origine : [Fen_Generation_Prefactures/controles_champs/R1] si nType_generation = 1 ET nIDPRODUITS_PAIEMENT < 1 → le message « Produit de paiement non sélectionné » est affiché
    // Règle d'origine : [Fen_Generation_Prefactures/controles_champs/R2] si nType_generation = 1 ET PAS (nIDPRODUITS_PAIEMENT < 1) ET HLitRecherchePremier(PRODUITS_PAIEMENT, IDPRODUITS_PAIEMENT, nIDPRODUITS_PAIEMENT) ET PRODUITS_PAIEMENT.PARAM_MONTANT = 2 → le message « Produit de paiement avec paramétrage 'Montant=Qté x PU' incorrect, La collecte utilise uniquement l'alcool pur » est affiché
    // Règle d'origine : [Fen_Generation_Prefactures/controles_champs/R3] si nType_generation = 1 ET datevalide(Sai_Date_Generation) = Faux → le message « Date de génération non sélectionnée » est affiché
    // Règle d'origine : [Fen_Generation_Prefactures/controles_champs/R4] si nType_generation = 1 ET DateValide(Sai_Date_Reglement) = Faux → le message « Date de règlement non sélectionnée » est affiché
    // Règle d'origine : [Fen_Generation_Prefactures/controles_champs/R5] si nType_generation = 2 ET DateValide(Sai_Date_Generation) = Faux → le message « Date de génération non sélectionnée » est affiché
    // Règle d'origine : [Fen_Generation_Prefactures/controles_champs/R6] si nType_generation = 2 ET Cmb_Type_Apport..ValeurMémorisée < 1 → le message « Type d'apport non sélectionné » est affiché
    // Règle d'origine : [Fen_Generation_Prefactures/controles_champs/R7] si nType_generation = 2 ET Cmb_SITe_Apport..ValeurMémorisée < 1 ET Composant_Parametres.Parametre_Lit("Dossier[Options]", "ComptabilitéParSIte") = "1" → le message « Site d'apport non sélectionné » est affiché
    // Règle d'origine : [Fen_Generation_Prefactures/controles_champs/R8] si bVisuOK ET Table_tTabPrefactures..Occurrence = 0 → le message « Aucune préfacture à générer » est affiché
    // Règle d'origine : [Fen_Generation_Prefactures/controles_champs/R9] si bVisuOK ET PAS (Table_tTabPrefactures..Occurrence = 0) ET TableCherche(COL_ValEtat, 2) > 0 ET TableCherche(COL_ValEtat, 0) < 1 ET TableCherche(COL_ValEtat, 1) < 1 → le message « Toutes les préfactures sont en erreur » est affiché
    // Règle d'origine : [Fen_Generation_Prefactures/controles_champs/R10] si bVisuOK ET PAS (Table_tTabPrefactures..Occurrence = 0) ET TableCherche(COL_ValEtat, 2) > 0 ET PAS (TableCherche(COL_ValEtat, 0) < 1 ET TableCherche(COL_ValEtat, 1) < 1) → le message « Présence de préfactures en erreur » est affiché
    // Règle d'origine : [Fen_Generation_Prefactures/controles_champs/R11] si PAS (bVisuOK) → le message « Visualisation des préfactures non lancée » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R1] si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « La famille doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R2] si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « La clé doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R3] si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // Règle d'origine : [Composant_Parametres/Est_Parametre_Valide/R1] si PAS (HLitRecherchePremier(SYS_PARAMS_DEFINITIONS, FamilleClef, [sFamille, sClef])) → `Est_Parametre_Valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : dialogue info
    // À reprendre : dialogue Info
    // À reprendre : dialogue Erreur
    // À reprendre : appel FeuxTricolores.Purger_Elements
    // À reprendre : appel RAD_AFFICHE
    setMessage("« Visualiser » : à réaliser.");
  }

  async function annulerLaSelection() {
    // Règle d'origine : [Fen_Generation_Prefactures/controles_champs/R1] si nType_generation = 1 ET nIDPRODUITS_PAIEMENT < 1 → le message « Produit de paiement non sélectionné » est affiché
    // Règle d'origine : [Fen_Generation_Prefactures/controles_champs/R2] si nType_generation = 1 ET PAS (nIDPRODUITS_PAIEMENT < 1) ET HLitRecherchePremier(PRODUITS_PAIEMENT, IDPRODUITS_PAIEMENT, nIDPRODUITS_PAIEMENT) ET PRODUITS_PAIEMENT.PARAM_MONTANT = 2 → le message « Produit de paiement avec paramétrage 'Montant=Qté x PU' incorrect, La collecte utilise uniquement l'alcool pur » est affiché
    // Règle d'origine : [Fen_Generation_Prefactures/controles_champs/R3] si nType_generation = 1 ET datevalide(Sai_Date_Generation) = Faux → le message « Date de génération non sélectionnée » est affiché
    // Règle d'origine : [Fen_Generation_Prefactures/controles_champs/R4] si nType_generation = 1 ET DateValide(Sai_Date_Reglement) = Faux → le message « Date de règlement non sélectionnée » est affiché
    // Règle d'origine : [Fen_Generation_Prefactures/controles_champs/R5] si nType_generation = 2 ET DateValide(Sai_Date_Generation) = Faux → le message « Date de génération non sélectionnée » est affiché
    // Règle d'origine : [Fen_Generation_Prefactures/controles_champs/R6] si nType_generation = 2 ET Cmb_Type_Apport..ValeurMémorisée < 1 → le message « Type d'apport non sélectionné » est affiché
    // Règle d'origine : [Fen_Generation_Prefactures/controles_champs/R7] si nType_generation = 2 ET Cmb_SITe_Apport..ValeurMémorisée < 1 ET Composant_Parametres.Parametre_Lit("Dossier[Options]", "ComptabilitéParSIte") = "1" → le message « Site d'apport non sélectionné » est affiché
    // Règle d'origine : [Fen_Generation_Prefactures/controles_champs/R8] si bVisuOK ET Table_tTabPrefactures..Occurrence = 0 → le message « Aucune préfacture à générer » est affiché
    // Règle d'origine : [Fen_Generation_Prefactures/controles_champs/R9] si bVisuOK ET PAS (Table_tTabPrefactures..Occurrence = 0) ET TableCherche(COL_ValEtat, 2) > 0 ET TableCherche(COL_ValEtat, 0) < 1 ET TableCherche(COL_ValEtat, 1) < 1 → le message « Toutes les préfactures sont en erreur » est affiché
    // Règle d'origine : [Fen_Generation_Prefactures/controles_champs/R10] si bVisuOK ET PAS (Table_tTabPrefactures..Occurrence = 0) ET TableCherche(COL_ValEtat, 2) > 0 ET PAS (TableCherche(COL_ValEtat, 0) < 1 ET TableCherche(COL_ValEtat, 1) < 1) → le message « Présence de préfactures en erreur » est affiché
    // Règle d'origine : [Fen_Generation_Prefactures/controles_champs/R11] si PAS (bVisuOK) → le message « Visualisation des préfactures non lancée » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R1] si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « La famille doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R2] si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « La clé doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R3] si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // Règle d'origine : [Composant_Parametres/Est_Parametre_Valide/R1] si PAS (HLitRecherchePremier(SYS_PARAMS_DEFINITIONS, FamilleClef, [sFamille, sClef])) → `Est_Parametre_Valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : dialogue Erreur
    // À reprendre : appel controles_champs
    setMessage("« Annuler la sélection » : à réaliser.");
  }

  async function selectionSurProduitsDePaiement() {
    // À reprendre : appel sql.Convertir_FiltreIn_EN_Enumeration
    // À reprendre : appel Menu_PRODUITS_PAIEMENT_Modal
    // À reprendre : appel sql.Convertir_Enumeration_EN_FiltreIn
    navigate("liste-des-produits-de-paiement");
  }

  async function selectionSurApports() {
    // À reprendre : appel sql.Convertir_FiltreIn_EN_Enumeration
    // À reprendre : appel Menu.Menu_APPORTS_Modal
    // À reprendre : appel sql.Convertir_Enumeration_EN_FiltreIn
    navigate("liste-des-apports");
  }

  async function imageApercu() {
    // Règle d'origine : [Etats/Controle_MDP_Utilisateur_RGPD/R1] si Variables.bRGP_ACTIF _ET_ Composant_RGPD.Renvoi_Protection_Active(sValEdition) ET PAS Composant_RGPD.Demande_Saisie_MDP_Utilisateur(SOCIETE.Raison_sociale, sMDP_ADMIN_Crypte) → le message « Mot de passe RGPD incorrect » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R1] si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « La famille doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R2] si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « La clé doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R3] si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // Règle d'origine : [Composant_Parametres/Est_Parametre_Valide/R1] si PAS (HLitRecherchePremier(SYS_PARAMS_DEFINITIONS, FamilleClef, [sFamille, sClef])) → `Est_Parametre_Valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue Info
    // À reprendre : appel Lance_Edition_PreFactures
    setMessage("« Image_Apercu » : à réaliser.");
  }

  async function bouton() {
    setMessage("« Bouton » : à réaliser.");
  }

  async function apercuDeToutesLesPrefactures() {
    // Règle d'origine : [Etats/Controle_MDP_Utilisateur_RGPD/R1] si Variables.bRGP_ACTIF _ET_ Composant_RGPD.Renvoi_Protection_Active(sValEdition) ET PAS Composant_RGPD.Demande_Saisie_MDP_Utilisateur(SOCIETE.Raison_sociale, sMDP_ADMIN_Crypte) → le message « Mot de passe RGPD incorrect » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R1] si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « La famille doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R2] si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « La clé doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R3] si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // Règle d'origine : [Composant_Parametres/Est_Parametre_Valide/R1] si PAS (HLitRecherchePremier(SYS_PARAMS_DEFINITIONS, FamilleClef, [sFamille, sClef])) → `Est_Parametre_Valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue Info
    // À reprendre : appel Lance_Edition_PreFactures
    setMessage("« Aperçu de toutes les préfactures » : à réaliser.");
  }

  async function valider() {
    // Règle d'origine : [Fen_Generation_Prefactures/RAD_VALIDE/R1] si Dialogue("Confirmez-vous la génération des préfactures ?") = 2 → le message « Confirmez-vous la génération des préfactures ? » est affiché
    // À reprendre : dialogue Dialogue
    // À reprendre : dialogue info
    // À reprendre : appel RAD_VALIDE
    fermer();
  }

  async function fermerAction() {
    // À reprendre : appel ferme
    fermer();
  }

  async function btnDetail() {
    // Règle d'origine : [Fen_Generation_Prefactures/controles_champs/R1] si nType_generation = 1 ET nIDPRODUITS_PAIEMENT < 1 → le message « Produit de paiement non sélectionné » est affiché
    // Règle d'origine : [Fen_Generation_Prefactures/controles_champs/R2] si nType_generation = 1 ET PAS (nIDPRODUITS_PAIEMENT < 1) ET HLitRecherchePremier(PRODUITS_PAIEMENT, IDPRODUITS_PAIEMENT, nIDPRODUITS_PAIEMENT) ET PRODUITS_PAIEMENT.PARAM_MONTANT = 2 → le message « Produit de paiement avec paramétrage 'Montant=Qté x PU' incorrect, La collecte utilise uniquement l'alcool pur » est affiché
    // Règle d'origine : [Fen_Generation_Prefactures/controles_champs/R3] si nType_generation = 1 ET datevalide(Sai_Date_Generation) = Faux → le message « Date de génération non sélectionnée » est affiché
    // Règle d'origine : [Fen_Generation_Prefactures/controles_champs/R4] si nType_generation = 1 ET DateValide(Sai_Date_Reglement) = Faux → le message « Date de règlement non sélectionnée » est affiché
    // Règle d'origine : [Fen_Generation_Prefactures/controles_champs/R5] si nType_generation = 2 ET DateValide(Sai_Date_Generation) = Faux → le message « Date de génération non sélectionnée » est affiché
    // Règle d'origine : [Fen_Generation_Prefactures/controles_champs/R6] si nType_generation = 2 ET Cmb_Type_Apport..ValeurMémorisée < 1 → le message « Type d'apport non sélectionné » est affiché
    // Règle d'origine : [Fen_Generation_Prefactures/controles_champs/R7] si nType_generation = 2 ET Cmb_SITe_Apport..ValeurMémorisée < 1 ET Composant_Parametres.Parametre_Lit("Dossier[Options]", "ComptabilitéParSIte") = "1" → le message « Site d'apport non sélectionné » est affiché
    // Règle d'origine : [Fen_Generation_Prefactures/controles_champs/R8] si bVisuOK ET Table_tTabPrefactures..Occurrence = 0 → le message « Aucune préfacture à générer » est affiché
    // Règle d'origine : [Fen_Generation_Prefactures/controles_champs/R9] si bVisuOK ET PAS (Table_tTabPrefactures..Occurrence = 0) ET TableCherche(COL_ValEtat, 2) > 0 ET TableCherche(COL_ValEtat, 0) < 1 ET TableCherche(COL_ValEtat, 1) < 1 → le message « Toutes les préfactures sont en erreur » est affiché
    // Règle d'origine : [Fen_Generation_Prefactures/controles_champs/R10] si bVisuOK ET PAS (Table_tTabPrefactures..Occurrence = 0) ET TableCherche(COL_ValEtat, 2) > 0 ET PAS (TableCherche(COL_ValEtat, 0) < 1 ET TableCherche(COL_ValEtat, 1) < 1) → le message « Présence de préfactures en erreur » est affiché
    // Règle d'origine : [Fen_Generation_Prefactures/controles_champs/R11] si PAS (bVisuOK) → le message « Visualisation des préfactures non lancée » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R1] si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « La famille doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R2] si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « La clé doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R3] si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // Règle d'origine : [Composant_Parametres/Est_Parametre_Valide/R1] si PAS (HLitRecherchePremier(SYS_PARAMS_DEFINITIONS, FamilleClef, [sFamille, sClef])) → `Est_Parametre_Valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : dialogue Erreur
    // À reprendre : appel controles_champs
    // À reprendre : appel maGestionFeux:AfficheDetail
    // À reprendre : appel Gerer_Allumage_Feux
    navigate("detail-des-messages");
  }

  async function actualiser() {
    // Règle d'origine : [Fen_Generation_Prefactures/controles_champs/R1] si nType_generation = 1 ET nIDPRODUITS_PAIEMENT < 1 → le message « Produit de paiement non sélectionné » est affiché
    // Règle d'origine : [Fen_Generation_Prefactures/controles_champs/R2] si nType_generation = 1 ET PAS (nIDPRODUITS_PAIEMENT < 1) ET HLitRecherchePremier(PRODUITS_PAIEMENT, IDPRODUITS_PAIEMENT, nIDPRODUITS_PAIEMENT) ET PRODUITS_PAIEMENT.PARAM_MONTANT = 2 → le message « Produit de paiement avec paramétrage 'Montant=Qté x PU' incorrect, La collecte utilise uniquement l'alcool pur » est affiché
    // Règle d'origine : [Fen_Generation_Prefactures/controles_champs/R3] si nType_generation = 1 ET datevalide(Sai_Date_Generation) = Faux → le message « Date de génération non sélectionnée » est affiché
    // Règle d'origine : [Fen_Generation_Prefactures/controles_champs/R4] si nType_generation = 1 ET DateValide(Sai_Date_Reglement) = Faux → le message « Date de règlement non sélectionnée » est affiché
    // Règle d'origine : [Fen_Generation_Prefactures/controles_champs/R5] si nType_generation = 2 ET DateValide(Sai_Date_Generation) = Faux → le message « Date de génération non sélectionnée » est affiché
    // Règle d'origine : [Fen_Generation_Prefactures/controles_champs/R6] si nType_generation = 2 ET Cmb_Type_Apport..ValeurMémorisée < 1 → le message « Type d'apport non sélectionné » est affiché
    // Règle d'origine : [Fen_Generation_Prefactures/controles_champs/R7] si nType_generation = 2 ET Cmb_SITe_Apport..ValeurMémorisée < 1 ET Composant_Parametres.Parametre_Lit("Dossier[Options]", "ComptabilitéParSIte") = "1" → le message « Site d'apport non sélectionné » est affiché
    // Règle d'origine : [Fen_Generation_Prefactures/controles_champs/R8] si bVisuOK ET Table_tTabPrefactures..Occurrence = 0 → le message « Aucune préfacture à générer » est affiché
    // Règle d'origine : [Fen_Generation_Prefactures/controles_champs/R9] si bVisuOK ET PAS (Table_tTabPrefactures..Occurrence = 0) ET TableCherche(COL_ValEtat, 2) > 0 ET TableCherche(COL_ValEtat, 0) < 1 ET TableCherche(COL_ValEtat, 1) < 1 → le message « Toutes les préfactures sont en erreur » est affiché
    // Règle d'origine : [Fen_Generation_Prefactures/controles_champs/R10] si bVisuOK ET PAS (Table_tTabPrefactures..Occurrence = 0) ET TableCherche(COL_ValEtat, 2) > 0 ET PAS (TableCherche(COL_ValEtat, 0) < 1 ET TableCherche(COL_ValEtat, 1) < 1) → le message « Présence de préfactures en erreur » est affiché
    // Règle d'origine : [Fen_Generation_Prefactures/controles_champs/R11] si PAS (bVisuOK) → le message « Visualisation des préfactures non lancée » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R1] si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « La famille doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R2] si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « La clé doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R3] si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // Règle d'origine : [Composant_Parametres/Est_Parametre_Valide/R1] si PAS (HLitRecherchePremier(SYS_PARAMS_DEFINITIONS, FamilleClef, [sFamille, sClef])) → `Est_Parametre_Valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : dialogue Erreur
    // À reprendre : appel Actualiser_Feux
    setMessage("« Actualiser » : à réaliser.");
  }

  async function deverrouillerLesErreursBloquantes() {
    // Règle d'origine : [Fen_Generation_Prefactures/controles_champs/R1] si nType_generation = 1 ET nIDPRODUITS_PAIEMENT < 1 → le message « Produit de paiement non sélectionné » est affiché
    // Règle d'origine : [Fen_Generation_Prefactures/controles_champs/R2] si nType_generation = 1 ET PAS (nIDPRODUITS_PAIEMENT < 1) ET HLitRecherchePremier(PRODUITS_PAIEMENT, IDPRODUITS_PAIEMENT, nIDPRODUITS_PAIEMENT) ET PRODUITS_PAIEMENT.PARAM_MONTANT = 2 → le message « Produit de paiement avec paramétrage 'Montant=Qté x PU' incorrect, La collecte utilise uniquement l'alcool pur » est affiché
    // Règle d'origine : [Fen_Generation_Prefactures/controles_champs/R3] si nType_generation = 1 ET datevalide(Sai_Date_Generation) = Faux → le message « Date de génération non sélectionnée » est affiché
    // Règle d'origine : [Fen_Generation_Prefactures/controles_champs/R4] si nType_generation = 1 ET DateValide(Sai_Date_Reglement) = Faux → le message « Date de règlement non sélectionnée » est affiché
    // Règle d'origine : [Fen_Generation_Prefactures/controles_champs/R5] si nType_generation = 2 ET DateValide(Sai_Date_Generation) = Faux → le message « Date de génération non sélectionnée » est affiché
    // Règle d'origine : [Fen_Generation_Prefactures/controles_champs/R6] si nType_generation = 2 ET Cmb_Type_Apport..ValeurMémorisée < 1 → le message « Type d'apport non sélectionné » est affiché
    // Règle d'origine : [Fen_Generation_Prefactures/controles_champs/R7] si nType_generation = 2 ET Cmb_SITe_Apport..ValeurMémorisée < 1 ET Composant_Parametres.Parametre_Lit("Dossier[Options]", "ComptabilitéParSIte") = "1" → le message « Site d'apport non sélectionné » est affiché
    // Règle d'origine : [Fen_Generation_Prefactures/controles_champs/R8] si bVisuOK ET Table_tTabPrefactures..Occurrence = 0 → le message « Aucune préfacture à générer » est affiché
    // Règle d'origine : [Fen_Generation_Prefactures/controles_champs/R9] si bVisuOK ET PAS (Table_tTabPrefactures..Occurrence = 0) ET TableCherche(COL_ValEtat, 2) > 0 ET TableCherche(COL_ValEtat, 0) < 1 ET TableCherche(COL_ValEtat, 1) < 1 → le message « Toutes les préfactures sont en erreur » est affiché
    // Règle d'origine : [Fen_Generation_Prefactures/controles_champs/R10] si bVisuOK ET PAS (Table_tTabPrefactures..Occurrence = 0) ET TableCherche(COL_ValEtat, 2) > 0 ET PAS (TableCherche(COL_ValEtat, 0) < 1 ET TableCherche(COL_ValEtat, 1) < 1) → le message « Présence de préfactures en erreur » est affiché
    // Règle d'origine : [Fen_Generation_Prefactures/controles_champs/R11] si PAS (bVisuOK) → le message « Visualisation des préfactures non lancée » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R1] si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « La famille doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R2] si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « La clé doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R3] si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // Règle d'origine : [Composant_Parametres/Est_Parametre_Valide/R1] si PAS (HLitRecherchePremier(SYS_PARAMS_DEFINITIONS, FamilleClef, [sFamille, sClef])) → `Est_Parametre_Valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : dialogue Erreur
    // À reprendre : appel controles_champs
    // À reprendre : appel maGestionFeux:Debloquer_TousFeuxRouge
    // À reprendre : appel Gerer_Allumage_Feux
    setMessage("« Déverrouiller les erreurs bloquantes » : à réaliser.");
  }

  return (
    <section className="screen" data-ecran={"Fen_Generation_Prefactures"}>
      <h1>{"Génération des préfactures"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"Sélecteur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Sel"} value={values["Sel"] ?? ''} onChange={(event) => change("Sel", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Type de collectes"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Sel_Type_Collecte"} value={values["Sel_Type_Collecte"] ?? ''} onChange={(event) => change("Sel_Type_Collecte", event.target.value)}>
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
          <span>{"Produit de paiement"}</span>
          <input data-testid={"Saisie_MC"} value={values["Saisie_MC"] ?? ''} onChange={(event) => change("Saisie_MC", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Date de génération :"}</span>
          <input data-testid={"Sai_Date_Generation"} value={values["Sai_Date_Generation"] ?? ''} onChange={(event) => change("Sai_Date_Generation", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Titre des préfactures"}</span>
          <input data-testid={"TITRE_COLLECTE"} value={values["TITRE_COLLECTE"] ?? ''} onChange={(event) => change("TITRE_COLLECTE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Sélecteur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Sel"} value={values["Sel"] ?? ''} onChange={(event) => change("Sel", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Sélecteur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Sel_apports_repartitions"} value={values["Sel_apports_repartitions"] ?? ''} onChange={(event) => change("Sel_apports_repartitions", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Sélecteur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Sel_apports_Facturation"} value={values["Sel_apports_Facturation"] ?? ''} onChange={(event) => change("Sel_apports_Facturation", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Sélecteur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Sel_Mode_Produit_Ligne"} value={values["Sel_Mode_Produit_Ligne"] ?? ''} onChange={(event) => change("Sel_Mode_Produit_Ligne", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Sélecteur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Sel_Destination"} value={values["Sel_Destination"] ?? ''} onChange={(event) => change("Sel_Destination", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Date de règlement :"}</span>
          <input data-testid={"Sai_Date_Reglement"} value={values["Sai_Date_Reglement"] ?? ''} onChange={(event) => change("Sai_Date_Reglement", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Type d'apport :"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Cmb_Type_Apport"} value={values["Cmb_Type_Apport"] ?? ''} onChange={(event) => change("Cmb_Type_Apport", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Sélecteur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Sel"} value={values["Sel"] ?? ''} onChange={(event) => change("Sel", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"int_Impression_Ligne_produit_Selectionne"} checked={values["int_Impression_Ligne_produit_Selectionne"] === 'true'} onChange={(event) => change("int_Impression_Ligne_produit_Selectionne", String(event.target.checked))} />
          {"Imprimer une ligne par produit de la sélection Produit paiement"}
        </label>
        <label className="field">
          <span>{"Type de facturation:"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Cmb_Type_Facture"} value={values["Cmb_Type_Facture"] ?? ''} onChange={(event) => change("Cmb_Type_Facture", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"Int_Deduction_Collecte"} checked={values["Int_Deduction_Collecte"] === 'true'} onChange={(event) => change("Int_Deduction_Collecte", String(event.target.checked))} />
          {"Déduire la collecte"}
        </label>
        <label className="field">
          <span>{"Titre des préfactures"}</span>
          <input data-testid={"TITRE_APPORT"} value={values["TITRE_APPORT"] ?? ''} onChange={(event) => change("TITRE_APPORT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Site d'apport :"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Cmb_Site_Apport"} value={values["Cmb_Site_Apport"] ?? ''} onChange={(event) => change("Cmb_Site_Apport", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"IDPREFACTURES_ENTETES"}</span>
          <input data-testid={"IDPREFACTURES_ENTETES"} value={values["IDPREFACTURES_ENTETES"] ?? ''} onChange={(event) => change("IDPREFACTURES_ENTETES", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Raison sociale"}</span>
          <input data-testid={"RAISON_SOCIALE"} value={values["RAISON_SOCIALE"] ?? ''} onChange={(event) => change("RAISON_SOCIALE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant H.T."}</span>
          <input data-testid={"MONTANT_HT"} value={values["MONTANT_HT"] ?? ''} onChange={(event) => change("MONTANT_HT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant TVA"}</span>
          <input data-testid={"MONTANT_TVA"} value={values["MONTANT_TVA"] ?? ''} onChange={(event) => change("MONTANT_TVA", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant T.T.C"}</span>
          <input data-testid={"MONTANT_TTC"} value={values["MONTANT_TTC"] ?? ''} onChange={(event) => change("MONTANT_TTC", event.target.value)} />
        </label>
        <label className="field">
          <span>{"ValEtat"}</span>
          <input data-testid={"COL_ValEtat"} value={values["COL_ValEtat"] ?? ''} onChange={(event) => change("COL_ValEtat", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Taux TVA 1"}</span>
          <input data-testid={"TAUXTVA1"} value={values["TAUXTVA1"] ?? ''} onChange={(event) => change("TAUXTVA1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Taux TVA 2"}</span>
          <input data-testid={"TAUXTVA2"} value={values["TAUXTVA2"] ?? ''} onChange={(event) => change("TAUXTVA2", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Taux TVA 3"}</span>
          <input data-testid={"TAUXTVA3"} value={values["TAUXTVA3"] ?? ''} onChange={(event) => change("TAUXTVA3", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Taux TVA 4"}</span>
          <input data-testid={"TAUXTVA4"} value={values["TAUXTVA4"] ?? ''} onChange={(event) => change("TAUXTVA4", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant H.T. 1"}</span>
          <input data-testid={"MONTANTHT1"} value={values["MONTANTHT1"] ?? ''} onChange={(event) => change("MONTANTHT1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant H.T. 2"}</span>
          <input data-testid={"MONTANTHT2"} value={values["MONTANTHT2"] ?? ''} onChange={(event) => change("MONTANTHT2", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant H.T. 3"}</span>
          <input data-testid={"MONTANTHT3"} value={values["MONTANTHT3"] ?? ''} onChange={(event) => change("MONTANTHT3", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant H.T. 4"}</span>
          <input data-testid={"MONTANTHT4"} value={values["MONTANTHT4"] ?? ''} onChange={(event) => change("MONTANTHT4", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant TVA 1"}</span>
          <input data-testid={"MONTANTTVA1"} value={values["MONTANTTVA1"] ?? ''} onChange={(event) => change("MONTANTTVA1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant T.T.C. 1"}</span>
          <input data-testid={"MONTANTTC1"} value={values["MONTANTTC1"] ?? ''} onChange={(event) => change("MONTANTTC1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant TVA 2"}</span>
          <input data-testid={"MONTANTTVA2"} value={values["MONTANTTVA2"] ?? ''} onChange={(event) => change("MONTANTTVA2", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant T.T.C. 2"}</span>
          <input data-testid={"MONTANTTC2"} value={values["MONTANTTC2"] ?? ''} onChange={(event) => change("MONTANTTC2", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant TVA 3"}</span>
          <input data-testid={"MONTANTTVA3"} value={values["MONTANTTVA3"] ?? ''} onChange={(event) => change("MONTANTTVA3", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant T.T.C. 3"}</span>
          <input data-testid={"MONTANTTC3"} value={values["MONTANTTC3"] ?? ''} onChange={(event) => change("MONTANTTC3", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant TVA 4"}</span>
          <input data-testid={"MONTANTTVA4"} value={values["MONTANTTVA4"] ?? ''} onChange={(event) => change("MONTANTTVA4", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant T.T.C. 4"}</span>
          <input data-testid={"MONTANTTC4"} value={values["MONTANTTC4"] ?? ''} onChange={(event) => change("MONTANTTC4", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Code"}</span>
          <input data-testid={"CODE_APPORTEUR"} value={values["CODE_APPORTEUR"] ?? ''} onChange={(event) => change("CODE_APPORTEUR", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Date règlement"}</span>
          <input data-testid={"DATE_REGLEMENT"} value={values["DATE_REGLEMENT"] ?? ''} onChange={(event) => change("DATE_REGLEMENT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Site d'apport"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"IDSITES_DISTILLERIES"} value={values["IDSITES_DISTILLERIES"] ?? ''} onChange={(event) => change("IDSITES_DISTILLERIES", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"N°"}</span>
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
          <span>{"TVA"}</span>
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
        <button type="button" data-testid={"BTN_Selection"} onClick={() => void selectionSurApporteurs()}>
          {"Sélection sur apporteurs"}
        </button>
        <button type="button" data-testid={"Btn_Voir"} onClick={() => void visualiser()}>
          {"Visualiser"}
        </button>
        <button type="button" data-testid={"Btn_Annuler_Selection"} onClick={() => void annulerLaSelection()}>
          {"Annuler la sélection"}
        </button>
        <button type="button" data-testid={"BTN_Selection"} onClick={() => void selectionSurProduitsDePaiement()}>
          {"Sélection sur Produits de paiement"}
        </button>
        <button type="button" data-testid={"BTN_Selection"} onClick={() => void selectionSurApports()}>
          {"Sélection sur apports"}
        </button>
        <button type="button" data-testid={"Image_Apercu"} onClick={() => void imageApercu()}>
          {"Image_Apercu"}
        </button>
        <button type="button" data-testid={"BTN_Etat"} onClick={() => void bouton()}>
          {"Bouton"}
        </button>
        <button type="button" data-testid={"Btn_Apercu"} onClick={() => void apercuDeToutesLesPrefactures()}>
          {"Aperçu de toutes les préfactures"}
        </button>
        <button type="button" data-testid={"BtnOK"} onClick={() => void valider()}>
          {"Valider"}
        </button>
        <button type="button" data-testid={"Btn_Fermer_Plan1"} onClick={() => void fermerAction()}>
          {"Fermer"}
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
      </div>
      {message && <p className="message">{message}</p>}
    </section>
  );
}
