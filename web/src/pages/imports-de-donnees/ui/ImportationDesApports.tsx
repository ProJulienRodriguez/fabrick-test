import { useEffect, useState } from 'react';
import { sysParamsValeursGateway } from '../../../entities/sys-params-valeurs';
import { societeGateway } from '../../../entities/societe';
import { sysParamsDefinitionsGateway } from '../../../entities/sys-params-definitions';
import { useGateway } from '../../../shared/di';
import { fermer, navigate } from '../../../shared/router';

/**
 * Écran d'origine Fen_Import_Apport (« Importation des apports »), lot L18 — Imports de données.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function ImportationDesApports() {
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

  async function btnSel() {
    // Règle d'origine : [Fen_Import_Apport/controles_champs/R1] si MaFenêtre..Plan = 3 ET PAS DateValide(Sai_du) → le message « La date de début n'est pas renseignée ! » est affiché
    // Règle d'origine : [Fen_Import_Apport/controles_champs/R2] si MaFenêtre..Plan = 3 ET PAS DateValide(Sai_au) → le message « La date de fin n'est pas renseignée ! » est affiché
    // Règle d'origine : [Fen_Import_Apport/controles_champs/R3] si MaFenêtre..Plan = 3 ET Sél_BaseWinstar[1] ET PAS fFichierExiste(Composant_Parametres.Parametre_Lit("Apports[Préférences]", "WinstarFic1")) → le message « Le fichier de l'application quai Winstar n°1 n'est pas accessible ! » est affiché
    // Règle d'origine : [Fen_Import_Apport/controles_champs/R4] si MaFenêtre..Plan = 3 ET Sél_BaseWinstar[2] ET PAS fFichierExiste(Composant_Parametres.Parametre_Lit("Apports[Préférences]", "WinstarFic2")) → le message « Le fichier de l'application quai Winstar n°2 n'est pas accessible ! » est affiché
    // Règle d'origine : [Fen_Import_Apport/Controles_Plan1/R1] si monModeleImport:Donne_ElementDetail(sNomChampAssocie, monDetailModele) ET monDetailModele.m_ASaisir ET PAS (bSaisie) → le message « [monDetailModele:sLibelleChamp] n'a pas été saisi ! » est affiché
    // Règle d'origine : [Fen_Import_Apport/Controles_Plan1/R2] si CMB_ModeleImport <= 0 → le message « Modèle d'import obligatoire ! » est affiché
    // Règle d'origine : [Fen_Import_Apport/Controles_Plan1/R3] si PAS (CMB_ModeleImport <= 0) ET PAS (monModeleImport:ControleViable(maGestionFeux)) → le message « Le modèle choisi n'est pas correctement configuré ! » est affiché
    // Règle d'origine : [Fen_Import_Apport/Controles_Plan1/R4] si SC_SelecteurFichier ~~ "" → le message « Pas de fichier sélectionné ! » est affiché
    // Règle d'origine : [Fen_Import_Apport/Controles_Plan1/R5] si PAS (SC_SelecteurFichier ~~ "") ET PAS fFichierExiste(SC_SelecteurFichier) → le message « Le fichier sélectionné n'existe pas ! » est affiché
    // Règle d'origine : [clMODELE_IMPORTAPPORT_ENTETE_BDD/Donne_ElementDetail/R1] si PAS (TableauCherche(:tabDetail, tccSansCasse + tcLinéaire, "m_NomChamp", sNomChamp) > 0) → `monModeleImport:Donne_ElementDetail` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [clMODELE_IMPORTAPPORT_ENTETE_BDD/ControleViable/R1] si monDetail:m_ValeurDefaut <> "" ET PAS bDefautOk → le message « Valeur par défaut du champ [monDetail:sLibelleChamp] incorrecte » est affiché
    // Règle d'origine : [clMODELE_IMPORTAPPORT_ENTETE_BDD/ControleViable/R2] si monDetail:bObligatoire ET PAS monDetail:DoitExister() → le message « Paramétrage du champ [monDetail:slibellechamp] obligatoire » est affiché
    // Règle d'origine : [clMODELE_IMPORTAPPORT_ENTETE_BDD/ControleViable/R3] si nNbApporteur = 0 → le message « Identification de l'apporteur (code ou CVI) obligatoire » est affiché
    // Règle d'origine : [clMODELE_IMPORTAPPORT_ENTETE_BDD/ControleViable/R4] si nNbApporteur = 2 → le message « Le code de l'apporteur ET son numéro CVI ne doivent pas être paramétrés en même temps » est affiché
    // Règle d'origine : [clMODELE_IMPORTAPPORT_ENTETE_BDD/ControleViable/R5] si (:tabDetail[:nIndicebrut]:DoitExister() OU :tabDetail[:nIndiceTare]:DoitExister() OU :tabDetail[:nIndicenet]:DoitExister()) ET :tabDetail[:nIndiceBrut] → le message « Paramétrer le poids brut, la tare et le poids net peut entraîner des incohérences » est affiché
    // Règle d'origine : [clMODELE_IMPORTAPPORT_ENTETE_BDD/ControleViable/R6] si (:tabDetail[:nIndicebrut]:DoitExister() OU :tabDetail[:nIndiceTare]:DoitExister() OU :tabDetail[:nIndicenet]:DoitExister()) ET :tabDetail[:nIndiceBrut] → le message « Le poids brut est paramétré mais pas la tare » est affiché
    // Règle d'origine : [clMODELE_IMPORTAPPORT_ENTETE_BDD/ControleViable/R7] si (:tabDetail[:nIndicebrut]:DoitExister() OU :tabDetail[:nIndiceTare]:DoitExister() OU :tabDetail[:nIndicenet]:DoitExister()) ET PAS :tabDetail[:nIndiceBrut] → le message « La tare est paramétrée mais pas le poids brut » est affiché
    // Règle d'origine : [clMODELE_IMPORTAPPORT_ENTETE_BDD/ControleViable/R8] si PAS bPoidsOK ET PAS :tabDetail[:nIndiceBrut]:DoitExister() → le message « Aucun poids, ni le volume ne sont paramétrés » est affiché
    // Règle d'origine : [clMODELE_IMPORTAPPORT_ENTETE_BDD/ControleViable/R9] si :Donne_ElementDetail(APPORTS.NUM_ApportNumerique..Nom, monDetailNumero) ET PAS (monDetailNumero:m_ValeurDefaut ~= "") ET val(monDetailNumero:m_ValeurDefaut) <= 0 → le message « Le numéro par défaut doit être supérieur à 0 ! » est affiché
    // Règle d'origine : [clMODELE_IMPORTAPPORT_ENTETE_BDD/Donne_ElementDetail/R1] si PAS (TableauCherche(:tabDetail, tccSansCasse + tcLinéaire, "m_NomChamp", sNomChamp) > 0) → `:Donne_ElementDetail` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R1] si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « La famille doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R2] si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « La clé doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R3] si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // Règle d'origine : [Composant_Parametres/Est_Parametre_Valide/R1] si PAS (HLitRecherchePremier(SYS_PARAMS_DEFINITIONS, FamilleClef, [sFamille, sClef])) → `Est_Parametre_Valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : dialogue Info
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue fSélecteur (ouverture d'un fichier)
    // À reprendre : appel controles_champs
    setMessage("« BTN_SEL » : à réaliser.");
  }

  async function retour() {
    setMessage("« Retour » : à réaliser.");
  }

  async function suivant() {
    // Règle d'origine : [Fen_Import_Apport/controles_champs/R1] si MaFenêtre..Plan = 3 ET PAS DateValide(Sai_du) → le message « La date de début n'est pas renseignée ! » est affiché
    // Règle d'origine : [Fen_Import_Apport/controles_champs/R2] si MaFenêtre..Plan = 3 ET PAS DateValide(Sai_au) → le message « La date de fin n'est pas renseignée ! » est affiché
    // Règle d'origine : [Fen_Import_Apport/controles_champs/R3] si MaFenêtre..Plan = 3 ET Sél_BaseWinstar[1] ET PAS fFichierExiste(Composant_Parametres.Parametre_Lit("Apports[Préférences]", "WinstarFic1")) → le message « Le fichier de l'application quai Winstar n°1 n'est pas accessible ! » est affiché
    // Règle d'origine : [Fen_Import_Apport/controles_champs/R4] si MaFenêtre..Plan = 3 ET Sél_BaseWinstar[2] ET PAS fFichierExiste(Composant_Parametres.Parametre_Lit("Apports[Préférences]", "WinstarFic2")) → le message « Le fichier de l'application quai Winstar n°2 n'est pas accessible ! » est affiché
    // Règle d'origine : [Fen_Import_Apport/Controles_Plan1/R1] si monModeleImport:Donne_ElementDetail(sNomChampAssocie, monDetailModele) ET monDetailModele.m_ASaisir ET PAS (bSaisie) → le message « [monDetailModele:sLibelleChamp] n'a pas été saisi ! » est affiché
    // Règle d'origine : [Fen_Import_Apport/Controles_Plan1/R2] si CMB_ModeleImport <= 0 → le message « Modèle d'import obligatoire ! » est affiché
    // Règle d'origine : [Fen_Import_Apport/Controles_Plan1/R3] si PAS (CMB_ModeleImport <= 0) ET PAS (monModeleImport:ControleViable(maGestionFeux)) → le message « Le modèle choisi n'est pas correctement configuré ! » est affiché
    // Règle d'origine : [Fen_Import_Apport/Controles_Plan1/R4] si SC_SelecteurFichier ~~ "" → le message « Pas de fichier sélectionné ! » est affiché
    // Règle d'origine : [Fen_Import_Apport/Controles_Plan1/R5] si PAS (SC_SelecteurFichier ~~ "") ET PAS fFichierExiste(SC_SelecteurFichier) → le message « Le fichier sélectionné n'existe pas ! » est affiché
    // Règle d'origine : [clMODELE_IMPORTAPPORT_ENTETE_BDD/Donne_ElementDetail/R1] si PAS (TableauCherche(:tabDetail, tccSansCasse + tcLinéaire, "m_NomChamp", sNomChamp) > 0) → `monModeleImport:Donne_ElementDetail` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [clMODELE_IMPORTAPPORT_ENTETE_BDD/ControleViable/R1] si monDetail:m_ValeurDefaut <> "" ET PAS bDefautOk → le message « Valeur par défaut du champ [monDetail:sLibelleChamp] incorrecte » est affiché
    // Règle d'origine : [clMODELE_IMPORTAPPORT_ENTETE_BDD/ControleViable/R2] si monDetail:bObligatoire ET PAS monDetail:DoitExister() → le message « Paramétrage du champ [monDetail:slibellechamp] obligatoire » est affiché
    // Règle d'origine : [clMODELE_IMPORTAPPORT_ENTETE_BDD/ControleViable/R3] si nNbApporteur = 0 → le message « Identification de l'apporteur (code ou CVI) obligatoire » est affiché
    // Règle d'origine : [clMODELE_IMPORTAPPORT_ENTETE_BDD/ControleViable/R4] si nNbApporteur = 2 → le message « Le code de l'apporteur ET son numéro CVI ne doivent pas être paramétrés en même temps » est affiché
    // Règle d'origine : [clMODELE_IMPORTAPPORT_ENTETE_BDD/ControleViable/R5] si (:tabDetail[:nIndicebrut]:DoitExister() OU :tabDetail[:nIndiceTare]:DoitExister() OU :tabDetail[:nIndicenet]:DoitExister()) ET :tabDetail[:nIndiceBrut] → le message « Paramétrer le poids brut, la tare et le poids net peut entraîner des incohérences » est affiché
    // Règle d'origine : [clMODELE_IMPORTAPPORT_ENTETE_BDD/ControleViable/R6] si (:tabDetail[:nIndicebrut]:DoitExister() OU :tabDetail[:nIndiceTare]:DoitExister() OU :tabDetail[:nIndicenet]:DoitExister()) ET :tabDetail[:nIndiceBrut] → le message « Le poids brut est paramétré mais pas la tare » est affiché
    // Règle d'origine : [clMODELE_IMPORTAPPORT_ENTETE_BDD/ControleViable/R7] si (:tabDetail[:nIndicebrut]:DoitExister() OU :tabDetail[:nIndiceTare]:DoitExister() OU :tabDetail[:nIndicenet]:DoitExister()) ET PAS :tabDetail[:nIndiceBrut] → le message « La tare est paramétrée mais pas le poids brut » est affiché
    // Règle d'origine : [clMODELE_IMPORTAPPORT_ENTETE_BDD/ControleViable/R8] si PAS bPoidsOK ET PAS :tabDetail[:nIndiceBrut]:DoitExister() → le message « Aucun poids, ni le volume ne sont paramétrés » est affiché
    // Règle d'origine : [clMODELE_IMPORTAPPORT_ENTETE_BDD/ControleViable/R9] si :Donne_ElementDetail(APPORTS.NUM_ApportNumerique..Nom, monDetailNumero) ET PAS (monDetailNumero:m_ValeurDefaut ~= "") ET val(monDetailNumero:m_ValeurDefaut) <= 0 → le message « Le numéro par défaut doit être supérieur à 0 ! » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R1] si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « La famille doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R2] si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « La clé doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R3] si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // Règle d'origine : [Composant_Parametres/Est_Parametre_Valide/R1] si PAS (HLitRecherchePremier(SYS_PARAMS_DEFINITIONS, FamilleClef, [sFamille, sClef])) → `Est_Parametre_Valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [clMODELE_IMPORTAPPORT_ENTETE_BDD/ImporterFichier/R1] si :m_Format = nFormatImportExcel → le message « pas encore, développé » est affiché
    // Règle d'origine : [clMODELE_IMPORTAPPORT_ENTETE_BDD/ImporterFichier/R2] si PAS (:m_Format = nFormatImportLargeurFixe OU :m_Format = nFormatImportDelimite) ET PAS (:m_Format = nFormatImportExcel) ET PAS (:m_Format = nFormatWinstar) → le message « cas [:m_Format] inattendu » est affiché
    // Règle d'origine : [clMODELE_IMPORTAPPORT_ENTETE_BDD/ImporterFichierTexte/R1] si PAS (fOuvre(sCheminFichier) <> -1) → le message « [ErreurInfo()] » est affiché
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
    // À reprendre : modification SYS_PARAMS_VALEURS (ligne ou valeurs à déterminer)
    // À reprendre : création SYS_PARAMS_VALEURS (ligne ou valeurs à déterminer)
    // À reprendre : dialogue Info
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue erreur
    // À reprendre : dialogue info
    // À reprendre : appel Passer_Etape2
    setMessage("« Suivant » : à réaliser.");
  }

  async function bouton() {
    // À reprendre : appel monModeleImport:AfficherControle
    setMessage("« Bouton » : à réaliser.");
  }

  async function suivant2() {
    // Règle d'origine : [Fen_Import_Apport/controles_champs/R1] si MaFenêtre..Plan = 3 ET PAS DateValide(Sai_du) → le message « La date de début n'est pas renseignée ! » est affiché
    // Règle d'origine : [Fen_Import_Apport/controles_champs/R2] si MaFenêtre..Plan = 3 ET PAS DateValide(Sai_au) → le message « La date de fin n'est pas renseignée ! » est affiché
    // Règle d'origine : [Fen_Import_Apport/controles_champs/R3] si MaFenêtre..Plan = 3 ET Sél_BaseWinstar[1] ET PAS fFichierExiste(Composant_Parametres.Parametre_Lit("Apports[Préférences]", "WinstarFic1")) → le message « Le fichier de l'application quai Winstar n°1 n'est pas accessible ! » est affiché
    // Règle d'origine : [Fen_Import_Apport/controles_champs/R4] si MaFenêtre..Plan = 3 ET Sél_BaseWinstar[2] ET PAS fFichierExiste(Composant_Parametres.Parametre_Lit("Apports[Préférences]", "WinstarFic2")) → le message « Le fichier de l'application quai Winstar n°2 n'est pas accessible ! » est affiché
    // Règle d'origine : [Fen_Import_Apport/Controles_Plan1/R1] si monModeleImport:Donne_ElementDetail(sNomChampAssocie, monDetailModele) ET monDetailModele.m_ASaisir ET PAS (bSaisie) → le message « [monDetailModele:sLibelleChamp] n'a pas été saisi ! » est affiché
    // Règle d'origine : [Fen_Import_Apport/Controles_Plan1/R2] si CMB_ModeleImport <= 0 → le message « Modèle d'import obligatoire ! » est affiché
    // Règle d'origine : [Fen_Import_Apport/Controles_Plan1/R3] si PAS (CMB_ModeleImport <= 0) ET PAS (monModeleImport:ControleViable(maGestionFeux)) → le message « Le modèle choisi n'est pas correctement configuré ! » est affiché
    // Règle d'origine : [Fen_Import_Apport/Controles_Plan1/R4] si SC_SelecteurFichier ~~ "" → le message « Pas de fichier sélectionné ! » est affiché
    // Règle d'origine : [Fen_Import_Apport/Controles_Plan1/R5] si PAS (SC_SelecteurFichier ~~ "") ET PAS fFichierExiste(SC_SelecteurFichier) → le message « Le fichier sélectionné n'existe pas ! » est affiché
    // Règle d'origine : [clMODELE_IMPORTAPPORT_ENTETE_BDD/Donne_ElementDetail/R1] si PAS (TableauCherche(:tabDetail, tccSansCasse + tcLinéaire, "m_NomChamp", sNomChamp) > 0) → `monModeleImport:Donne_ElementDetail` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [clMODELE_IMPORTAPPORT_ENTETE_BDD/ControleViable/R1] si monDetail:m_ValeurDefaut <> "" ET PAS bDefautOk → le message « Valeur par défaut du champ [monDetail:sLibelleChamp] incorrecte » est affiché
    // Règle d'origine : [clMODELE_IMPORTAPPORT_ENTETE_BDD/ControleViable/R2] si monDetail:bObligatoire ET PAS monDetail:DoitExister() → le message « Paramétrage du champ [monDetail:slibellechamp] obligatoire » est affiché
    // Règle d'origine : [clMODELE_IMPORTAPPORT_ENTETE_BDD/ControleViable/R3] si nNbApporteur = 0 → le message « Identification de l'apporteur (code ou CVI) obligatoire » est affiché
    // Règle d'origine : [clMODELE_IMPORTAPPORT_ENTETE_BDD/ControleViable/R4] si nNbApporteur = 2 → le message « Le code de l'apporteur ET son numéro CVI ne doivent pas être paramétrés en même temps » est affiché
    // Règle d'origine : [clMODELE_IMPORTAPPORT_ENTETE_BDD/ControleViable/R5] si (:tabDetail[:nIndicebrut]:DoitExister() OU :tabDetail[:nIndiceTare]:DoitExister() OU :tabDetail[:nIndicenet]:DoitExister()) ET :tabDetail[:nIndiceBrut] → le message « Paramétrer le poids brut, la tare et le poids net peut entraîner des incohérences » est affiché
    // Règle d'origine : [clMODELE_IMPORTAPPORT_ENTETE_BDD/ControleViable/R6] si (:tabDetail[:nIndicebrut]:DoitExister() OU :tabDetail[:nIndiceTare]:DoitExister() OU :tabDetail[:nIndicenet]:DoitExister()) ET :tabDetail[:nIndiceBrut] → le message « Le poids brut est paramétré mais pas la tare » est affiché
    // Règle d'origine : [clMODELE_IMPORTAPPORT_ENTETE_BDD/ControleViable/R7] si (:tabDetail[:nIndicebrut]:DoitExister() OU :tabDetail[:nIndiceTare]:DoitExister() OU :tabDetail[:nIndicenet]:DoitExister()) ET PAS :tabDetail[:nIndiceBrut] → le message « La tare est paramétrée mais pas le poids brut » est affiché
    // Règle d'origine : [clMODELE_IMPORTAPPORT_ENTETE_BDD/ControleViable/R8] si PAS bPoidsOK ET PAS :tabDetail[:nIndiceBrut]:DoitExister() → le message « Aucun poids, ni le volume ne sont paramétrés » est affiché
    // Règle d'origine : [clMODELE_IMPORTAPPORT_ENTETE_BDD/ControleViable/R9] si :Donne_ElementDetail(APPORTS.NUM_ApportNumerique..Nom, monDetailNumero) ET PAS (monDetailNumero:m_ValeurDefaut ~= "") ET val(monDetailNumero:m_ValeurDefaut) <= 0 → le message « Le numéro par défaut doit être supérieur à 0 ! » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R1] si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « La famille doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R2] si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « La clé doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R3] si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // Règle d'origine : [Composant_Parametres/Est_Parametre_Valide/R1] si PAS (HLitRecherchePremier(SYS_PARAMS_DEFINITIONS, FamilleClef, [sFamille, sClef])) → `Est_Parametre_Valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [clMODELE_IMPORTAPPORT_ENTETE_BDD/ImporterFichier/R1] si :m_Format = nFormatImportExcel → le message « pas encore, développé » est affiché
    // Règle d'origine : [clMODELE_IMPORTAPPORT_ENTETE_BDD/ImporterFichier/R2] si PAS (:m_Format = nFormatImportLargeurFixe OU :m_Format = nFormatImportDelimite) ET PAS (:m_Format = nFormatImportExcel) ET PAS (:m_Format = nFormatWinstar) → le message « cas [:m_Format] inattendu » est affiché
    // Règle d'origine : [clMODELE_IMPORTAPPORT_ENTETE_BDD/ImporterFichierTexte/R1] si PAS (fOuvre(sCheminFichier) <> -1) → le message « [ErreurInfo()] » est affiché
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
    // À reprendre : modification SYS_PARAMS_VALEURS (ligne ou valeurs à déterminer)
    // À reprendre : création SYS_PARAMS_VALEURS (ligne ou valeurs à déterminer)
    // À reprendre : dialogue Info
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue erreur
    // À reprendre : dialogue info
    // À reprendre : appel Passer_Etape2
    setMessage("« Suivant » : à réaliser.");
  }

  async function valider() {
    // Règle d'origine : [Fen_Import_Apport/RAD_VALIDE/R1] si ouinon("Valider l'import des tickets valides?") <> Oui → le message « Valider l'import des tickets valides? » est affiché
    // Règle d'origine : [clMODELE_IMPORTAPPORT_ENTETE_BDD/Valider_Import/R1] si PAS HTransactionDébut() → le message « Importation d'apports Erreur à l'ouverture de la transaction [HErreurInfo()] » est affiché
    // Règle d'origine : [clMODELE_IMPORTAPPORT_ENTETE_BDD/Valider_Import/R2] si monApport:nEtat = 0 ET PAS HAjoute(apports) → le message « Importation d'apports Erreur lors de l'écriture de l'apport ligne [monApport:nLigne] » est affiché
    // Règle d'origine : [clMODELE_IMPORTAPPORT_ENTETE_BDD/Donne_ElementDetail/R1] si PAS (TableauCherche(:tabDetail, tccSansCasse + tcLinéaire, "m_NomChamp", sNomChamp) > 0) → `:Donne_ElementDetail` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : création apports (ligne ou valeurs à déterminer)
    // À reprendre : dialogue ouinon
    // À reprendre : dialogue erreur
    // À reprendre : dialogue Erreur
    // À reprendre : appel RAD_VALIDE
    fermer();
  }

  async function fermerAction() {
    // À reprendre : appel ferme
    fermer();
  }

  async function btnDetail() {
    // À reprendre : appel maGestionFeux:AfficheDetail
    // À reprendre : appel Gerer_Allumage_Feux
    navigate("detail-des-messages");
  }

  async function actualiser() {
    // Règle d'origine : [Fen_Import_Apport/controles_champs/R1] si MaFenêtre..Plan = 3 ET PAS DateValide(Sai_du) → le message « La date de début n'est pas renseignée ! » est affiché
    // Règle d'origine : [Fen_Import_Apport/controles_champs/R2] si MaFenêtre..Plan = 3 ET PAS DateValide(Sai_au) → le message « La date de fin n'est pas renseignée ! » est affiché
    // Règle d'origine : [Fen_Import_Apport/controles_champs/R3] si MaFenêtre..Plan = 3 ET Sél_BaseWinstar[1] ET PAS fFichierExiste(Composant_Parametres.Parametre_Lit("Apports[Préférences]", "WinstarFic1")) → le message « Le fichier de l'application quai Winstar n°1 n'est pas accessible ! » est affiché
    // Règle d'origine : [Fen_Import_Apport/controles_champs/R4] si MaFenêtre..Plan = 3 ET Sél_BaseWinstar[2] ET PAS fFichierExiste(Composant_Parametres.Parametre_Lit("Apports[Préférences]", "WinstarFic2")) → le message « Le fichier de l'application quai Winstar n°2 n'est pas accessible ! » est affiché
    // Règle d'origine : [Fen_Import_Apport/Controles_Plan1/R1] si monModeleImport:Donne_ElementDetail(sNomChampAssocie, monDetailModele) ET monDetailModele.m_ASaisir ET PAS (bSaisie) → le message « [monDetailModele:sLibelleChamp] n'a pas été saisi ! » est affiché
    // Règle d'origine : [Fen_Import_Apport/Controles_Plan1/R2] si CMB_ModeleImport <= 0 → le message « Modèle d'import obligatoire ! » est affiché
    // Règle d'origine : [Fen_Import_Apport/Controles_Plan1/R3] si PAS (CMB_ModeleImport <= 0) ET PAS (monModeleImport:ControleViable(maGestionFeux)) → le message « Le modèle choisi n'est pas correctement configuré ! » est affiché
    // Règle d'origine : [Fen_Import_Apport/Controles_Plan1/R4] si SC_SelecteurFichier ~~ "" → le message « Pas de fichier sélectionné ! » est affiché
    // Règle d'origine : [Fen_Import_Apport/Controles_Plan1/R5] si PAS (SC_SelecteurFichier ~~ "") ET PAS fFichierExiste(SC_SelecteurFichier) → le message « Le fichier sélectionné n'existe pas ! » est affiché
    // Règle d'origine : [clMODELE_IMPORTAPPORT_ENTETE_BDD/Donne_ElementDetail/R1] si PAS (TableauCherche(:tabDetail, tccSansCasse + tcLinéaire, "m_NomChamp", sNomChamp) > 0) → `monModeleImport:Donne_ElementDetail` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [clMODELE_IMPORTAPPORT_ENTETE_BDD/ControleViable/R1] si monDetail:m_ValeurDefaut <> "" ET PAS bDefautOk → le message « Valeur par défaut du champ [monDetail:sLibelleChamp] incorrecte » est affiché
    // Règle d'origine : [clMODELE_IMPORTAPPORT_ENTETE_BDD/ControleViable/R2] si monDetail:bObligatoire ET PAS monDetail:DoitExister() → le message « Paramétrage du champ [monDetail:slibellechamp] obligatoire » est affiché
    // Règle d'origine : [clMODELE_IMPORTAPPORT_ENTETE_BDD/ControleViable/R3] si nNbApporteur = 0 → le message « Identification de l'apporteur (code ou CVI) obligatoire » est affiché
    // Règle d'origine : [clMODELE_IMPORTAPPORT_ENTETE_BDD/ControleViable/R4] si nNbApporteur = 2 → le message « Le code de l'apporteur ET son numéro CVI ne doivent pas être paramétrés en même temps » est affiché
    // Règle d'origine : [clMODELE_IMPORTAPPORT_ENTETE_BDD/ControleViable/R5] si (:tabDetail[:nIndicebrut]:DoitExister() OU :tabDetail[:nIndiceTare]:DoitExister() OU :tabDetail[:nIndicenet]:DoitExister()) ET :tabDetail[:nIndiceBrut] → le message « Paramétrer le poids brut, la tare et le poids net peut entraîner des incohérences » est affiché
    // Règle d'origine : [clMODELE_IMPORTAPPORT_ENTETE_BDD/ControleViable/R6] si (:tabDetail[:nIndicebrut]:DoitExister() OU :tabDetail[:nIndiceTare]:DoitExister() OU :tabDetail[:nIndicenet]:DoitExister()) ET :tabDetail[:nIndiceBrut] → le message « Le poids brut est paramétré mais pas la tare » est affiché
    // Règle d'origine : [clMODELE_IMPORTAPPORT_ENTETE_BDD/ControleViable/R7] si (:tabDetail[:nIndicebrut]:DoitExister() OU :tabDetail[:nIndiceTare]:DoitExister() OU :tabDetail[:nIndicenet]:DoitExister()) ET PAS :tabDetail[:nIndiceBrut] → le message « La tare est paramétrée mais pas le poids brut » est affiché
    // Règle d'origine : [clMODELE_IMPORTAPPORT_ENTETE_BDD/ControleViable/R8] si PAS bPoidsOK ET PAS :tabDetail[:nIndiceBrut]:DoitExister() → le message « Aucun poids, ni le volume ne sont paramétrés » est affiché
    // Règle d'origine : [clMODELE_IMPORTAPPORT_ENTETE_BDD/ControleViable/R9] si :Donne_ElementDetail(APPORTS.NUM_ApportNumerique..Nom, monDetailNumero) ET PAS (monDetailNumero:m_ValeurDefaut ~= "") ET val(monDetailNumero:m_ValeurDefaut) <= 0 → le message « Le numéro par défaut doit être supérieur à 0 ! » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R1] si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « La famille doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R2] si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « La clé doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R3] si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // Règle d'origine : [Composant_Parametres/Est_Parametre_Valide/R1] si PAS (HLitRecherchePremier(SYS_PARAMS_DEFINITIONS, FamilleClef, [sFamille, sClef])) → `Est_Parametre_Valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : dialogue Info
    // À reprendre : dialogue Erreur
    // À reprendre : appel Actualiser_Feux
    setMessage("« Actualiser » : à réaliser.");
  }

  async function deverrouillerLesErreursBloquantes() {
    // À reprendre : appel maGestionFeux:Debloquer_TousFeuxRouge
    // À reprendre : appel Gerer_Allumage_Feux
    setMessage("« Déverrouiller les erreurs bloquantes » : à réaliser.");
  }

  return (
    <section className="screen" data-ecran={"Fen_Import_Apport"}>
      <h1>{"Importation des apports"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"Modèle d'import"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"CMB_ModeleImport"} value={values["CMB_ModeleImport"] ?? ''} onChange={(event) => change("CMB_ModeleImport", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Fichier :"}</span>
          <input data-testid={"SAI_FIC"} value={values["SAI_FIC"] ?? ''} onChange={(event) => change("SAI_FIC", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Combo_MC"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Combo_MC"} value={values["Combo_MC"] ?? ''} onChange={(event) => change("Combo_MC", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Site d'apport"}</span>
          <input data-testid={"Saisie_MC"} value={values["Saisie_MC"] ?? ''} onChange={(event) => change("Saisie_MC", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Combo_MC"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Combo_MC"} value={values["Combo_MC"] ?? ''} onChange={(event) => change("Combo_MC", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Type d'apport"}</span>
          <input data-testid={"Saisie_MC"} value={values["Saisie_MC"] ?? ''} onChange={(event) => change("Saisie_MC", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Zone"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"CMB_ZoneViti"} value={values["CMB_ZoneViti"] ?? ''} onChange={(event) => change("CMB_ZoneViti", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Type de vin"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"CMB_TypeVin"} value={values["CMB_TypeVin"] ?? ''} onChange={(event) => change("CMB_TypeVin", event.target.value)}>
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
          <span>{"Produit"}</span>
          <input data-testid={"Saisie_MC"} value={values["Saisie_MC"] ?? ''} onChange={(event) => change("Saisie_MC", event.target.value)} />
        </label>
        <label className="field">
          <span>{"N° d'apport"}</span>
          <input data-testid={"SAI_NUM_ApportNumerique"} value={values["SAI_NUM_ApportNumerique"] ?? ''} onChange={(event) => change("SAI_NUM_ApportNumerique", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Date"}</span>
          <input data-testid={"SAI_DATE"} value={values["SAI_DATE"] ?? ''} onChange={(event) => change("SAI_DATE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Combo_MC"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Combo_MC"} value={values["Combo_MC"] ?? ''} onChange={(event) => change("Combo_MC", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Transporteur"}</span>
          <input data-testid={"Saisie_MC"} value={values["Saisie_MC"] ?? ''} onChange={(event) => change("Saisie_MC", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Degré"}</span>
          <input data-testid={"SAI_DEGRE"} value={values["SAI_DEGRE"] ?? ''} onChange={(event) => change("SAI_DEGRE", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"INT_FLAGANALYSE"} checked={values["INT_FLAGANALYSE"] === 'true'} onChange={(event) => change("INT_FLAGANALYSE", String(event.target.checked))} />
          {"INT_FLAGANALYSE"}
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"INT_TRANSPORT_ADHERENT"} checked={values["INT_TRANSPORT_ADHERENT"] === 'true'} onChange={(event) => change("INT_TRANSPORT_ADHERENT", String(event.target.checked))} />
          {"INT_TRANSPORT_ADHERENT"}
        </label>
        <label className="field">
          <span>{"N° importé"}</span>
          <input data-testid={"m_NUM_ApportNumerique"} value={values["m_NUM_ApportNumerique"] ?? ''} onChange={(event) => change("m_NUM_ApportNumerique", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Date"}</span>
          <input data-testid={"m_DATE"} value={values["m_DATE"] ?? ''} onChange={(event) => change("m_DATE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Apporteur"}</span>
          <input data-testid={"m_IDAPPORTEURS"} value={values["m_IDAPPORTEURS"] ?? ''} onChange={(event) => change("m_IDAPPORTEURS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Produit"}</span>
          <input data-testid={"m_IDPRODUITS"} value={values["m_IDPRODUITS"] ?? ''} onChange={(event) => change("m_IDPRODUITS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Transporteur"}</span>
          <input data-testid={"m_IDTRANSPORTEURS"} value={values["m_IDTRANSPORTEURS"] ?? ''} onChange={(event) => change("m_IDTRANSPORTEURS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"N° accompagnement"}</span>
          <input data-testid={"m_NUM_DOC_ACCOMPAGNEMENT"} value={values["m_NUM_DOC_ACCOMPAGNEMENT"] ?? ''} onChange={(event) => change("m_NUM_DOC_ACCOMPAGNEMENT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Volume"}</span>
          <input data-testid={"m_VOLUME"} value={values["m_VOLUME"] ?? ''} onChange={(event) => change("m_VOLUME", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Poids Brut"}</span>
          <input data-testid={"m_POIDSBRUT"} value={values["m_POIDSBRUT"] ?? ''} onChange={(event) => change("m_POIDSBRUT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Tare"}</span>
          <input data-testid={"m_TARE"} value={values["m_TARE"] ?? ''} onChange={(event) => change("m_TARE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Poids net"}</span>
          <input data-testid={"m_POIDSNET"} value={values["m_POIDSNET"] ?? ''} onChange={(event) => change("m_POIDSNET", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Code app."}</span>
          <input data-testid={"m_IDAPPORTEURSCode"} value={values["m_IDAPPORTEURSCode"] ?? ''} onChange={(event) => change("m_IDAPPORTEURSCode", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Ligne"}</span>
          <input data-testid={"COL_Ligne"} value={values["COL_Ligne"] ?? ''} onChange={(event) => change("COL_Ligne", event.target.value)} />
        </label>
        <label className="field">
          <span>{"ValEtat"}</span>
          <input data-testid={"COL_ValEtat"} value={values["COL_ValEtat"] ?? ''} onChange={(event) => change("COL_ValEtat", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Lieu de l'acquit"}</span>
          <input data-testid={"m_BureauAccompagnement"} value={values["m_BureauAccompagnement"] ?? ''} onChange={(event) => change("m_BureauAccompagnement", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Observation"}</span>
          <input data-testid={"m_OBSERVATION"} value={values["m_OBSERVATION"] ?? ''} onChange={(event) => change("m_OBSERVATION", event.target.value)} />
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
          <span>{"Base à importer"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Sél_BaseWinstar"} value={values["Sél_BaseWinstar"] ?? ''} onChange={(event) => change("Sél_BaseWinstar", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Apports du"}</span>
          <input data-testid={"Sai_du"} value={values["Sai_du"] ?? ''} onChange={(event) => change("Sai_du", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Au"}</span>
          <input data-testid={"Sai_au"} value={values["Sai_au"] ?? ''} onChange={(event) => change("Sai_au", event.target.value)} />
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
        <button type="button" data-testid={"BTN_SEL"} onClick={() => void btnSel()}>
          {"BTN_SEL"}
        </button>
        <button type="button" data-testid={"Btn_Retour"} onClick={() => void retour()}>
          {"Retour"}
        </button>
        <button type="button" data-testid={"Btn_Suivant"} onClick={() => void suivant()}>
          {"Suivant"}
        </button>
        <button type="button" data-testid={"BTN_Etat"} onClick={() => void bouton()}>
          {"Bouton"}
        </button>
        <button type="button" data-testid={"Btn_Suivant1"} onClick={() => void suivant2()}>
          {"Suivant"}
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
