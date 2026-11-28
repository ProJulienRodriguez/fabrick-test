import { useEffect, useState } from 'react';
import { sysParamsValeursGateway } from '../../../entities/sys-params-valeurs';
import { societeGateway } from '../../../entities/societe';
import { sysParamsDefinitionsGateway } from '../../../entities/sys-params-definitions';
import { useGateway } from '../../../shared/di';
import { fermer, navigate } from '../../../shared/router';

/**
 * Écran d'origine Table_APPORTEURS (« Liste des apporteurs »), lot L5 — Apporteurs.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function ListeDesApporteurs() {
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

  async function selectionRapide() {
    // À reprendre : appel Menu_Selection_Rapide
    navigate("selection-rapide");
  }

  async function miseAJourRapide() {
    // Règle d'origine : [Gestion_Niveau_Securite/Demande_Autorisation/R1] si Saisie(<§?150EB3FC0190A5FD§>, sMotDePasse, sQuestion) = 1 ET SansEspace(sMotDePasse) <> "" ET PAS (nNiveauAccorde > 0 ET nNiveauAccorde <= nNiveauDemande) → le message « Accès protégé niveau [nNiveauDemande] refusé. » est affiché
    // Règle d'origine : [Composant_MAJ_Rapide/Ouvre_Ecran_MAJ/R1] si TableauCherche(Fonctions_Internes.tTabMaj_Table, tcLinéairePremier, "sTable_Source", sTable) > 0 ET PAS (Ouvre(Fen_MAJ, sTable, tTabLocal, sSQLSelectionAUtiliser, sPrefiltreAUtiliser, sAlias_Source)) → `Composant_MAJ_Rapide.Ouvre_Ecran_MAJ` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Composant_MAJ_Rapide/Ouvre_Ecran_MAJ/R2] si PAS (TableauCherche(Fonctions_Internes.tTabMaj_Table, tcLinéairePremier, "sTable_Source", sTable) > 0) → `Composant_MAJ_Rapide.Ouvre_Ecran_MAJ` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : dialogue Erreur
    // À reprendre : appel Gestion_Niveau_Securite.Demande_Autorisation
    // À reprendre : appel Composant_MAJ_Rapide.Ouvre_Ecran_MAJ
    // À reprendre : appel WCP2_Ecran::Raffraichir_TableComposant
    navigate("mise-a-jour-rapide");
  }

  async function nouveauInser() {
    // Règle d'origine : [Table_APPORTEURS/Ouvre_Fiche/R1] si sModeOuverture = "Création" ET PAS BDD.Controle_Avant_Modifications(sNomFic, "", 1) → le traitement est interrompu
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
    navigate("fiche-apporteur");
  }

  async function modifierCtrlM() {
    // Règle d'origine : [Table_APPORTEURS/Ouvre_Fiche/R2] si (sModeOuverture = "Modif" OU sModeOuverture = "Visu") ET TableSelectOccurrence(sTable) = 0 → le message « Aucune ligne sélectionnée dans la liste en cours » est affiché
    // Règle d'origine : [Table_APPORTEURS/Ouvre_Fiche/R3] si (sModeOuverture = "Modif" OU sModeOuverture = "Visu") ET PAS (TableSelectOccurrence(sTable) = 0) ET TableSelectOccurrence(sTable) >= 1000 ET Dialogue("Vous avez demandé à passer en modification sur %1 fiche(s). Cette opération peut être relativement longue.", nNombreLigne) = 2 → le message « Vous avez demandé à passer en modification sur [nNombreLigne] fiche(s). Cette opération peut être relativement longue. » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R1] si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « La famille doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R2] si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « La clé doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R3] si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // Règle d'origine : [Composant_Parametres/Est_Parametre_Valide/R1] si PAS (HLitRecherchePremier(SYS_PARAMS_DEFINITIONS, FamilleClef, [sFamille, sClef])) → `Est_Parametre_Valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Ecrans/MDIFenetre_En_Cours/R1] si sAlias = "" → `MDIFenetre_En_Cours` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue Dialogue
    // À reprendre : dialogue info
    // À reprendre : appel Ouvre_Fiche
    navigate("fiche-apporteur");
  }

  async function supprimerSuppr() {
    // Règle d'origine : [Table_APPORTEURS/Supprimer/R1] si TableSelectOccurrence(sTable) = 0 → le message « Aucune ligne sélectionnée dans la liste en cours » est affiché
    // Règle d'origine : [Table_APPORTEURS/Supprimer/R2] si PAS (TableSelectOccurrence(sTable) = 0) ET Dialogue("%1", sMessage, sVerbeConfirmation) = 1 ET OngletTable = 1 ET PAS ExécuteTraitement("BDD.Controle_Avant_Modifications", trtProcédureProjet, sNomFic, sFiltre, 3) → le traitement est interrompu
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
    // À reprendre : appel Imprimer
    setMessage("« Imprimer (Ctrl+P) » : à réaliser.");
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
    // Règle d'origine : [Table_APPORTEURS/Ouvre_Fiche/R2] si (sModeOuverture = "Modif" OU sModeOuverture = "Visu") ET TableSelectOccurrence(sTable) = 0 → le message « Aucune ligne sélectionnée dans la liste en cours » est affiché
    // Règle d'origine : [Table_APPORTEURS/Ouvre_Fiche/R3] si (sModeOuverture = "Modif" OU sModeOuverture = "Visu") ET PAS (TableSelectOccurrence(sTable) = 0) ET TableSelectOccurrence(sTable) >= 1000 ET Dialogue("Vous avez demandé à passer en modification sur %1 fiche(s). Cette opération peut être relativement longue.", nNombreLigne) = 2 → le message « Vous avez demandé à passer en modification sur [nNombreLigne] fiche(s). Cette opération peut être relativement longue. » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R1] si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « La famille doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R2] si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « La clé doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R3] si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // Règle d'origine : [Composant_Parametres/Est_Parametre_Valide/R1] si PAS (HLitRecherchePremier(SYS_PARAMS_DEFINITIONS, FamilleClef, [sFamille, sClef])) → `Est_Parametre_Valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Ecrans/MDIFenetre_En_Cours/R1] si sAlias = "" → `MDIFenetre_En_Cours` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue Dialogue
    // À reprendre : dialogue info
    // À reprendre : appel Ouvre_Fiche
    navigate("fiche-apporteur");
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
    <section className="screen" data-ecran={"Table_APPORTEURS"}>
      <h1>{"Liste des apporteurs"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"Identifiant de APPORTEURS"}</span>
          <input data-testid={"IDAPPORTEURS"} value={values["IDAPPORTEURS"] ?? ''} onChange={(event) => change("IDAPPORTEURS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Code"}</span>
          <input data-testid={"CODE_APPORTEUR"} value={values["CODE_APPORTEUR"] ?? ''} onChange={(event) => change("CODE_APPORTEUR", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"EST_INACTIF"} checked={values["EST_INACTIF"] === 'true'} onChange={(event) => change("EST_INACTIF", String(event.target.checked))} />
          {"Inactif"}
        </label>
        <label className="field">
          <span>{"Raison sociale"}</span>
          <input data-testid={"RAISON_SOCIALE"} value={values["RAISON_SOCIALE"] ?? ''} onChange={(event) => change("RAISON_SOCIALE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDSITES_DISTILLERIES"}</span>
          <input data-testid={"IDSITES_DISTILLERIES"} value={values["IDSITES_DISTILLERIES"] ?? ''} onChange={(event) => change("IDSITES_DISTILLERIES", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Code site distillerie"}</span>
          <input data-testid={"CODE_SITE"} value={values["CODE_SITE"] ?? ''} onChange={(event) => change("CODE_SITE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDDISTILLERIE_APPORTEUSE"}</span>
          <input data-testid={"IDDISTILLERIE_APPORTEUSE"} value={values["IDDISTILLERIE_APPORTEUSE"] ?? ''} onChange={(event) => change("IDDISTILLERIE_APPORTEUSE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Code distillerie apporteuse"}</span>
          <input data-testid={"CODE_DISTILLERIE_APPORTEUSE"} value={values["CODE_DISTILLERIE_APPORTEUSE"] ?? ''} onChange={(event) => change("CODE_DISTILLERIE_APPORTEUSE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDAPPORTEURS_GROUPEMENT"}</span>
          <input data-testid={"IDAPPORTEURS_GROUPEMENT"} value={values["IDAPPORTEURS_GROUPEMENT"] ?? ''} onChange={(event) => change("IDAPPORTEURS_GROUPEMENT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Code apporteur groupement"}</span>
          <input data-testid={"CODE_APPORTEUR_GP"} value={values["CODE_APPORTEUR_GP"] ?? ''} onChange={(event) => change("CODE_APPORTEUR_GP", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDTYPE_APPORTEUR"}</span>
          <input data-testid={"IDTYPE_APPORTEUR"} value={values["IDTYPE_APPORTEUR"] ?? ''} onChange={(event) => change("IDTYPE_APPORTEUR", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Code type apporteur"}</span>
          <input data-testid={"CODE_TYPE_APPORTEUR"} value={values["CODE_TYPE_APPORTEUR"] ?? ''} onChange={(event) => change("CODE_TYPE_APPORTEUR", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"ADHERENT"} checked={values["ADHERENT"] === 'true'} onChange={(event) => change("ADHERENT", String(event.target.checked))} />
          {"Adhérent"}
        </label>
        <label className="field">
          <span>{"N°CVI (EVV)"}</span>
          <input data-testid={"NOCVI_EVV"} value={values["NOCVI_EVV"] ?? ''} onChange={(event) => change("NOCVI_EVV", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDVITI_COMMUNES"}</span>
          <input data-testid={"IDVITI_COMMUNES"} value={values["IDVITI_COMMUNES"] ?? ''} onChange={(event) => change("IDVITI_COMMUNES", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Code commune"}</span>
          <input data-testid={"CODE_VITI_COMMUNES"} value={values["CODE_VITI_COMMUNES"] ?? ''} onChange={(event) => change("CODE_VITI_COMMUNES", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"ASSUJETTITVA"} checked={values["ASSUJETTITVA"] === 'true'} onChange={(event) => change("ASSUJETTITVA", String(event.target.checked))} />
          {"Assujetti TVA"}
        </label>
        <label className="field">
          <span>{"Numéro TVA"}</span>
          <input data-testid={"NUM_TVA"} value={values["NUM_TVA"] ?? ''} onChange={(event) => change("NUM_TVA", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Numéro d'accise"}</span>
          <input data-testid={"NUM_ACCISE"} value={values["NUM_ACCISE"] ?? ''} onChange={(event) => change("NUM_ACCISE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Numéro bouilleur de cru"}</span>
          <input data-testid={"NUM_BOUILLEUR"} value={values["NUM_BOUILLEUR"] ?? ''} onChange={(event) => change("NUM_BOUILLEUR", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Numéro de SIRET"}</span>
          <input data-testid={"NUM_SIRET"} value={values["NUM_SIRET"] ?? ''} onChange={(event) => change("NUM_SIRET", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"RENTE"} checked={values["RENTE"] === 'true'} onChange={(event) => change("RENTE", String(event.target.checked))} />
          {"Rente"}
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"DEMITARIF"} checked={values["DEMITARIF"] === 'true'} onChange={(event) => change("DEMITARIF", String(event.target.checked))} />
          {"Demi tarif"}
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
          <span>{"Adresse 1"}</span>
          <input data-testid={"ADRESSE1"} value={values["ADRESSE1"] ?? ''} onChange={(event) => change("ADRESSE1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Adresse 2"}</span>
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
          <span>{"Téléphone 1"}</span>
          <input data-testid={"TELEPHONE1"} value={values["TELEPHONE1"] ?? ''} onChange={(event) => change("TELEPHONE1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Téléphone 2"}</span>
          <input data-testid={"TELEPHONE2"} value={values["TELEPHONE2"] ?? ''} onChange={(event) => change("TELEPHONE2", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Téléphone Portable"}</span>
          <input data-testid={"TELEPHONEPORTABLE"} value={values["TELEPHONEPORTABLE"] ?? ''} onChange={(event) => change("TELEPHONEPORTABLE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Télécopie"}</span>
          <input data-testid={"TELECOPIE"} value={values["TELECOPIE"] ?? ''} onChange={(event) => change("TELECOPIE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"EMail"}</span>
          <input data-testid={"ADRESSEEMAIL"} value={values["ADRESSEEMAIL"] ?? ''} onChange={(event) => change("ADRESSEEMAIL", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"ENVOI_EMAILING"} checked={values["ENVOI_EMAILING"] === 'true'} onChange={(event) => change("ENVOI_EMAILING", String(event.target.checked))} />
          {"Envoi par Emailing"}
        </label>
        <label className="field">
          <span>{"Site internet"}</span>
          <input data-testid={"ADRESSESITE"} value={values["ADRESSESITE"] ?? ''} onChange={(event) => change("ADRESSESITE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Date naissance"}</span>
          <input data-testid={"DATENAISSANCE"} value={values["DATENAISSANCE"] ?? ''} onChange={(event) => change("DATENAISSANCE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDSECTEUR"}</span>
          <input data-testid={"IDSECTEUR"} value={values["IDSECTEUR"] ?? ''} onChange={(event) => change("IDSECTEUR", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Code secteur"}</span>
          <input data-testid={"CODE_SECTEUR"} value={values["CODE_SECTEUR"] ?? ''} onChange={(event) => change("CODE_SECTEUR", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDRACINE_COMPTABLE"}</span>
          <input data-testid={"IDRACINE_COMPTABLE"} value={values["IDRACINE_COMPTABLE"] ?? ''} onChange={(event) => change("IDRACINE_COMPTABLE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Code racine comptable"}</span>
          <input data-testid={"CODE_RACINE_COMPTABLE"} value={values["CODE_RACINE_COMPTABLE"] ?? ''} onChange={(event) => change("CODE_RACINE_COMPTABLE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Numéro de compte comptable"}</span>
          <input data-testid={"NUM_CPT"} value={values["NUM_CPT"] ?? ''} onChange={(event) => change("NUM_CPT", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"APPORTEUR_MARC"} checked={values["APPORTEUR_MARC"] === 'true'} onChange={(event) => change("APPORTEUR_MARC", String(event.target.checked))} />
          {"Apporteur de marc"}
        </label>
        <label className="field">
          <span>{"IDTRANSPORTEURS"}</span>
          <input data-testid={"IDTRANSPORTEURS"} value={values["IDTRANSPORTEURS"] ?? ''} onChange={(event) => change("IDTRANSPORTEURS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Raison sociale transporteur"}</span>
          <input data-testid={"Raison_sociale_TRANSPORTEURS"} value={values["Raison_sociale_TRANSPORTEURS"] ?? ''} onChange={(event) => change("Raison_sociale_TRANSPORTEURS", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"TRANSPORT_ADHERENT"} checked={values["TRANSPORT_ADHERENT"] === 'true'} onChange={(event) => change("TRANSPORT_ADHERENT", String(event.target.checked))} />
          {"transport adhérent"}
        </label>
        <label className="field">
          <span>{"IDMODE_REGLEMENT"}</span>
          <input data-testid={"IDMODE_REGLEMENT"} value={values["IDMODE_REGLEMENT"] ?? ''} onChange={(event) => change("IDMODE_REGLEMENT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Code mode règlement"}</span>
          <input data-testid={"CODE_MODE_REGLEMENT"} value={values["CODE_MODE_REGLEMENT"] ?? ''} onChange={(event) => change("CODE_MODE_REGLEMENT", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"ENRICHISSEMENT"} checked={values["ENRICHISSEMENT"] === 'true'} onChange={(event) => change("ENRICHISSEMENT", String(event.target.checked))} />
          {"Enrichissement"}
        </label>
        <label className="field">
          <span>{"Date d'adhésion"}</span>
          <input data-testid={"DATE_ADHESION"} value={values["DATE_ADHESION"] ?? ''} onChange={(event) => change("DATE_ADHESION", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Date de fin d'engagement"}</span>
          <input data-testid={"DATE_FIN_ENGAGEMENT"} value={values["DATE_FIN_ENGAGEMENT"] ?? ''} onChange={(event) => change("DATE_FIN_ENGAGEMENT", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"MANDAT"} checked={values["MANDAT"] === 'true'} onChange={(event) => change("MANDAT", String(event.target.checked))} />
          {"Mandat de facturation"}
        </label>
        <label className="field">
          <span>{"Date mandat de facturation"}</span>
          <input data-testid={"DATE_MANDAT"} value={values["DATE_MANDAT"] ?? ''} onChange={(event) => change("DATE_MANDAT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Matricule"}</span>
          <input data-testid={"NUM_MANDAT"} value={values["NUM_MANDAT"] ?? ''} onChange={(event) => change("NUM_MANDAT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Nom de l'exploitation"}</span>
          <input data-testid={"NOME"} value={values["NOME"] ?? ''} onChange={(event) => change("NOME", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Adresse 1 exploitation"}</span>
          <input data-testid={"ADRESSE1E"} value={values["ADRESSE1E"] ?? ''} onChange={(event) => change("ADRESSE1E", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Adresse 2 exploitation"}</span>
          <input data-testid={"ADRESSE2E"} value={values["ADRESSE2E"] ?? ''} onChange={(event) => change("ADRESSE2E", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Code Postal exploitation"}</span>
          <input data-testid={"CODEPOSTALE"} value={values["CODEPOSTALE"] ?? ''} onChange={(event) => change("CODEPOSTALE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Ville exploitation"}</span>
          <input data-testid={"VILLEE"} value={values["VILLEE"] ?? ''} onChange={(event) => change("VILLEE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Téléphone 1 exploitation"}</span>
          <input data-testid={"TELEPHONE1E"} value={values["TELEPHONE1E"] ?? ''} onChange={(event) => change("TELEPHONE1E", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Téléphone 2 exploitation"}</span>
          <input data-testid={"TELEPHONE2E"} value={values["TELEPHONE2E"] ?? ''} onChange={(event) => change("TELEPHONE2E", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Téléphone Portable exploitation"}</span>
          <input data-testid={"TELEPHONEPORTABLEE"} value={values["TELEPHONEPORTABLEE"] ?? ''} onChange={(event) => change("TELEPHONEPORTABLEE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Télécopie exploitation"}</span>
          <input data-testid={"TELECOPIEE"} value={values["TELECOPIEE"] ?? ''} onChange={(event) => change("TELECOPIEE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"EMail exploitation"}</span>
          <input data-testid={"ADRESSEEMAILE"} value={values["ADRESSEEMAILE"] ?? ''} onChange={(event) => change("ADRESSEEMAILE", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"ENVOI_EMAILINGE"} checked={values["ENVOI_EMAILINGE"] === 'true'} onChange={(event) => change("ENVOI_EMAILINGE", String(event.target.checked))} />
          {"Envoi par Emailing exploitation"}
        </label>
        <label className="field">
          <span>{"Site internet exploitation"}</span>
          <input data-testid={"ADRESSESITEE"} value={values["ADRESSESITEE"] ?? ''} onChange={(event) => change("ADRESSESITEE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Observations"}</span>
          <input data-testid={"OBSERVATIONS"} value={values["OBSERVATIONS"] ?? ''} onChange={(event) => change("OBSERVATIONS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Site apporteur"}</span>
          <input data-testid={"LIBELLE_SITE"} value={values["LIBELLE_SITE"] ?? ''} onChange={(event) => change("LIBELLE_SITE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Distillerie apporteuse"}</span>
          <input data-testid={"LIBELLE_DISTILLERIE_APPORTEUSE"} value={values["LIBELLE_DISTILLERIE_APPORTEUSE"] ?? ''} onChange={(event) => change("LIBELLE_DISTILLERIE_APPORTEUSE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Type apporteur"}</span>
          <input data-testid={"LIBELLE_TYPE_APPORTEUR"} value={values["LIBELLE_TYPE_APPORTEUR"] ?? ''} onChange={(event) => change("LIBELLE_TYPE_APPORTEUR", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Secteur"}</span>
          <input data-testid={"LIBELLE_SECTEUR"} value={values["LIBELLE_SECTEUR"] ?? ''} onChange={(event) => change("LIBELLE_SECTEUR", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Racine comptable"}</span>
          <input data-testid={"LIBELLE_RACINE_COMPTABLE"} value={values["LIBELLE_RACINE_COMPTABLE"] ?? ''} onChange={(event) => change("LIBELLE_RACINE_COMPTABLE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Mode règlement"}</span>
          <input data-testid={"LIBELLE_MODE_REGLEMENT"} value={values["LIBELLE_MODE_REGLEMENT"] ?? ''} onChange={(event) => change("LIBELLE_MODE_REGLEMENT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Dépôt"}</span>
          <input data-testid={"LIBELLE_DEPOTS"} value={values["LIBELLE_DEPOTS"] ?? ''} onChange={(event) => change("LIBELLE_DEPOTS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Courtier"}</span>
          <input data-testid={"Raison_sociale_COURTIER"} value={values["Raison_sociale_COURTIER"] ?? ''} onChange={(event) => change("Raison_sociale_COURTIER", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Registre du commerce"}</span>
          <input data-testid={"REGISTRE_COMMERCE"} value={values["REGISTRE_COMMERCE"] ?? ''} onChange={(event) => change("REGISTRE_COMMERCE", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"APPORTEUR_PARTIEL"} checked={values["APPORTEUR_PARTIEL"] === 'true'} onChange={(event) => change("APPORTEUR_PARTIEL", String(event.target.checked))} />
          {"Apporteur partiel"}
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"APPORTEUR_LIES"} checked={values["APPORTEUR_LIES"] === 'true'} onChange={(event) => change("APPORTEUR_LIES", String(event.target.checked))} />
          {"Apporteur lies"}
        </label>
        <label className="field">
          <span>{"Nombre de parts"}</span>
          <input data-testid={"NBR_PARTS_PS"} value={values["NBR_PARTS_PS"] ?? ''} onChange={(event) => change("NBR_PARTS_PS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Valorisation"}</span>
          <input data-testid={"VALORISATION_PS"} value={values["VALORISATION_PS"] ?? ''} onChange={(event) => change("VALORISATION_PS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Adresse com."}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"ADRESSE_COMMUNICATION"} value={values["ADRESSE_COMMUNICATION"] ?? ''} onChange={(event) => change("ADRESSE_COMMUNICATION", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Sélecteur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Sel_Actif"} value={values["Sel_Actif"] ?? ''} onChange={(event) => change("Sel_Actif", event.target.value)}>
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
        <button type="button" data-testid={"Btn_Selection_Rapide"} onClick={() => void selectionRapide()}>
          {"Sélection rapide"}
        </button>
        <button type="button" data-testid={"Btn_MAJ_Rapide"} onClick={() => void miseAJourRapide()}>
          {"Mise à jour rapide"}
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
