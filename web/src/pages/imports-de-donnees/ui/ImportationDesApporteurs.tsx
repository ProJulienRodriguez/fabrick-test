import { useEffect, useState } from 'react';
import { apporteursGateway } from '../../../entities/apporteurs';
import { typeApporteurGateway } from '../../../entities/type-apporteur';
import { sitesDistilleriesGateway } from '../../../entities/sites-distilleries';
import { distillerieApporteuseGateway } from '../../../entities/distillerie-apporteuse';
import { vitiCommunesGateway } from '../../../entities/viti-communes';
import { contactFonctionGateway } from '../../../entities/contact-fonction';
import { zoneViticoleGateway } from '../../../entities/zone-viticole';
import { sysParamsValeursGateway } from '../../../entities/sys-params-valeurs';
import { sysParamsDefinitionsGateway } from '../../../entities/sys-params-definitions';
import { societeGateway } from '../../../entities/societe';
import { useGateway } from '../../../shared/di';
import { fermer, navigate } from '../../../shared/router';

/**
 * Écran d'origine Fen_Import_Apporteurs (« Importation des apporteurs »), lot L18 — Imports de données.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function ImportationDesApporteurs() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');
  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));
  const apporteurs = useGateway(apporteursGateway);
  const typeApporteur = useGateway(typeApporteurGateway);
  const sitesDistilleries = useGateway(sitesDistilleriesGateway);
  const distillerieApporteuse = useGateway(distillerieApporteuseGateway);
  const vitiCommunes = useGateway(vitiCommunesGateway);
  const contactFonction = useGateway(contactFonctionGateway);
  const zoneViticole = useGateway(zoneViticoleGateway);
  const sysParamsValeurs = useGateway(sysParamsValeursGateway);
  const sysParamsDefinitions = useGateway(sysParamsDefinitionsGateway);
  const societe = useGateway(societeGateway);
  // Lignes lues à l'ouverture, par chemin d'API.
  const [lists, setLists] = useState<Record<string, Array<Record<string, unknown>>>>({});

  useEffect(() => {
    const sources: Array<[string, () => Promise<unknown[]>]> = [["/apporteurs", () => apporteurs.list()], ["/type_apporteur", () => typeApporteur.list()], ["/sites_distilleries", () => sitesDistilleries.list()], ["/distillerie_apporteuse", () => distillerieApporteuse.list()], ["/viti_communes", () => vitiCommunes.list()], ["/contact_fonction", () => contactFonction.list()], ["/zone_viticole", () => zoneViticole.list()], ["/sys_params_valeurs", () => sysParamsValeurs.list()], ["/sys_params_definitions", () => sysParamsDefinitions.list()], ["/societe", () => societe.list()]];
    for (const [path, load] of sources) {
      load()
        .then((found) => setLists((current) => ({ ...current, [path]: found as Array<Record<string, unknown>> })))
        .catch((cause: Error) => setMessage(cause.message));
    }
  }, []);

  async function retour() {
    setMessage("« Retour » : à réaliser.");
  }

  async function selFichier() {
    // Règle d'origine : [Fen_Import_Apporteurs/controles_champs/R1] si SAI_Fichier = "" _OU_ fFichierExiste(SAI_Fichier) = Faux → le message « Veuillez sélectionner un fichier d'importation » est affiché
    // Règle d'origine : [Fen_Import_Apporteurs/controles_champs/R2] si PAS (SAI_Fichier = "" _OU_ fFichierExiste(SAI_Fichier) = Faux) ET Table_Apporteur.code = "" → le message « Code apporteur vide » est affiché
    // Règle d'origine : [Fen_Import_Apporteurs/controles_champs/R3] si PAS (SAI_Fichier = "" _OU_ fFichierExiste(SAI_Fichier) = Faux) ET PAS (Table_Apporteur.code = "") ET HLitRecherchePremier(APPORTEURS, CODE_APPORTEUR, Table_APPORTEUR.code) → le message « Code apporteur déjà existant [Table_APPORTEUR.code] » est affiché
    // Règle d'origine : [Fen_Import_Apporteurs/controles_champs/R4] si PAS (SAI_Fichier = "" _OU_ fFichierExiste(SAI_Fichier) = Faux) ET PAS (Table_Apporteur.code = "") ET TableCherche(CODE, Table_Apporteur.code, rechercheIdentique, Table_Apporteur + 1) > 0 → le message « Code apporteur en double dans le fichier [Table_Apporteur.Code] » est affiché
    // Règle d'origine : [Fen_Import_Apporteurs/controles_champs/R5] si PAS (SAI_Fichier = "" _OU_ fFichierExiste(SAI_Fichier) = Faux) ET PAS HLitRecherchePremier(TYPE_APPORTEUR, CODE, Table_Apporteur.Type_apporteur) → le message « Type apporteur inconnu [Table_Apporteur.Type_apporteur] » est affiché
    // Règle d'origine : [Fen_Import_Apporteurs/controles_champs/R6] si PAS (SAI_Fichier = "" _OU_ fFichierExiste(SAI_Fichier) = Faux) ET Table_Apporteur.Date_naissance <> "" ET PAS DateValide(Table_Apporteur.Date_naissance) → le message « Date naissance invalide [Table_Apporteur.Date_naissance] » est affiché
    // Règle d'origine : [Fen_Import_Apporteurs/controles_champs/R7] si PAS (SAI_Fichier = "" _OU_ fFichierExiste(SAI_Fichier) = Faux) ET Table_Apporteur.Site_apporteur <> "" ET PAS HLitRecherchePremier(SITES_DISTILLERIES, CODE_SITE, Table_Apporteur.Site_apporteur) → le message « Site apporteur inconnu [Table_Apporteur.Site_apporteur] » est affiché
    // Règle d'origine : [Fen_Import_Apporteurs/controles_champs/R8] si PAS (SAI_Fichier = "" _OU_ fFichierExiste(SAI_Fichier) = Faux) ET Table_Apporteur.Distillerie_apporteuse <> "" ET PAS HLitRecherchePremier(DISTILLERIE_APPORTEUSE, code, Table_Apporteur.Distillerie_apporteuse) → le message « Distillerie apporteuse inconnu [Table_Apporteur.Distillerie_apporteuse] » est affiché
    // Règle d'origine : [Fen_Import_Apporteurs/controles_champs/R9] si PAS (SAI_Fichier = "" _OU_ fFichierExiste(SAI_Fichier) = Faux) ET Table_Apporteur.Groupement_code <> "" ET PAS HLitRecherchePremier(APPORTEURS, CODE_APPORTEUR, Table_Apporteur.Groupement_code) → le message « Groupement inconnu [Table_Apporteur.Groupement_code] » est affiché
    // Règle d'origine : [Fen_Import_Apporteurs/controles_champs/R10] si PAS (SAI_Fichier = "" _OU_ fFichierExiste(SAI_Fichier) = Faux) ET Table_Apporteur.Commune_déclaration <> "" ET PAS HLitRecherchePremier(VITI_COMMUNES, CODE, Table_Apporteur.Commune_déclaration) → le message « Commune de déclaration inconnue [Table_Apporteur.Commune_déclaration] » est affiché
    // Règle d'origine : [Fen_Import_Apporteurs/controles_champs/R11] si PAS (SAI_Fichier = "" _OU_ fFichierExiste(SAI_Fichier) = Faux) ET Table_Apporteur.Contact_fonction <> "" ET PAS HLitRecherchePremier(Contact_fonction, Code, Table_Apporteur.Contact_fonction) → le message « Code fonction du contact inconnu [Table_Apporteur.Contact_fonction] » est affiché
    // Règle d'origine : [Fen_Import_Apporteurs/controles_champs/R12] si PAS (SAI_Fichier = "" _OU_ fFichierExiste(SAI_Fichier) = Faux) ET Table_Apporteur.Zone_viticole <> "" ET PAS HLitRecherchePremier(ZONE_VITICOLE, CODE, Table_Apporteur.Zone_viticole) → le message « Zone viticole inconnue [Table_Apporteur.Zone_viticole] » est affiché
    // Règle d'origine : [Fen_Import_Apporteurs/controles_champs/R13] si PAS (SAI_Fichier = "" _OU_ fFichierExiste(SAI_Fichier) = Faux) ET Table_Apporteur.Raison_sociale = "" → le message « Raison sociale doit être non vide » est affiché
    // Règle d'origine : [Fen_Import_Apporteurs/controles_champs/R14] si PAS (SAI_Fichier = "" _OU_ fFichierExiste(SAI_Fichier) = Faux) ET Table_Apporteur.Adresse_comunication PAS DANS (0, 1) → le message « Adresse communication doit être égal à 0 ou 1 [Table_Apporteur.Adresse_comunication] » est affiché
    // À reprendre : dialogue Erreur
    // À reprendre : appel MAJ_fichier_Import
    setMessage("« SelFichier » : à réaliser.");
  }

  async function valider() {
    // Règle d'origine : [Fen_Import_Apporteurs/RAD_VALIDE/R1] si Dialogue("Confirmez-vous l'importation du fichier apporteur ?") = 2 → le message « Confirmez-vous l'importation du fichier apporteur ? » est affiché
    // À reprendre : création APPORTEURS (ligne ou valeurs à déterminer)
    // À reprendre : création contacts (ligne ou valeurs à déterminer)
    // À reprendre : création APPORTEURS_CONTACTS (ligne ou valeurs à déterminer)
    // À reprendre : création ZCODESPOSTAUX (ligne ou valeurs à déterminer)
    // À reprendre : dialogue Dialogue
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue erreur
    // À reprendre : dialogue info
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
    // Règle d'origine : [Fen_Import_Apporteurs/controles_champs/R1] si SAI_Fichier = "" _OU_ fFichierExiste(SAI_Fichier) = Faux → le message « Veuillez sélectionner un fichier d'importation » est affiché
    // Règle d'origine : [Fen_Import_Apporteurs/controles_champs/R2] si PAS (SAI_Fichier = "" _OU_ fFichierExiste(SAI_Fichier) = Faux) ET Table_Apporteur.code = "" → le message « Code apporteur vide » est affiché
    // Règle d'origine : [Fen_Import_Apporteurs/controles_champs/R3] si PAS (SAI_Fichier = "" _OU_ fFichierExiste(SAI_Fichier) = Faux) ET PAS (Table_Apporteur.code = "") ET HLitRecherchePremier(APPORTEURS, CODE_APPORTEUR, Table_APPORTEUR.code) → le message « Code apporteur déjà existant [Table_APPORTEUR.code] » est affiché
    // Règle d'origine : [Fen_Import_Apporteurs/controles_champs/R4] si PAS (SAI_Fichier = "" _OU_ fFichierExiste(SAI_Fichier) = Faux) ET PAS (Table_Apporteur.code = "") ET TableCherche(CODE, Table_Apporteur.code, rechercheIdentique, Table_Apporteur + 1) > 0 → le message « Code apporteur en double dans le fichier [Table_Apporteur.Code] » est affiché
    // Règle d'origine : [Fen_Import_Apporteurs/controles_champs/R5] si PAS (SAI_Fichier = "" _OU_ fFichierExiste(SAI_Fichier) = Faux) ET PAS HLitRecherchePremier(TYPE_APPORTEUR, CODE, Table_Apporteur.Type_apporteur) → le message « Type apporteur inconnu [Table_Apporteur.Type_apporteur] » est affiché
    // Règle d'origine : [Fen_Import_Apporteurs/controles_champs/R6] si PAS (SAI_Fichier = "" _OU_ fFichierExiste(SAI_Fichier) = Faux) ET Table_Apporteur.Date_naissance <> "" ET PAS DateValide(Table_Apporteur.Date_naissance) → le message « Date naissance invalide [Table_Apporteur.Date_naissance] » est affiché
    // Règle d'origine : [Fen_Import_Apporteurs/controles_champs/R7] si PAS (SAI_Fichier = "" _OU_ fFichierExiste(SAI_Fichier) = Faux) ET Table_Apporteur.Site_apporteur <> "" ET PAS HLitRecherchePremier(SITES_DISTILLERIES, CODE_SITE, Table_Apporteur.Site_apporteur) → le message « Site apporteur inconnu [Table_Apporteur.Site_apporteur] » est affiché
    // Règle d'origine : [Fen_Import_Apporteurs/controles_champs/R8] si PAS (SAI_Fichier = "" _OU_ fFichierExiste(SAI_Fichier) = Faux) ET Table_Apporteur.Distillerie_apporteuse <> "" ET PAS HLitRecherchePremier(DISTILLERIE_APPORTEUSE, code, Table_Apporteur.Distillerie_apporteuse) → le message « Distillerie apporteuse inconnu [Table_Apporteur.Distillerie_apporteuse] » est affiché
    // Règle d'origine : [Fen_Import_Apporteurs/controles_champs/R9] si PAS (SAI_Fichier = "" _OU_ fFichierExiste(SAI_Fichier) = Faux) ET Table_Apporteur.Groupement_code <> "" ET PAS HLitRecherchePremier(APPORTEURS, CODE_APPORTEUR, Table_Apporteur.Groupement_code) → le message « Groupement inconnu [Table_Apporteur.Groupement_code] » est affiché
    // Règle d'origine : [Fen_Import_Apporteurs/controles_champs/R10] si PAS (SAI_Fichier = "" _OU_ fFichierExiste(SAI_Fichier) = Faux) ET Table_Apporteur.Commune_déclaration <> "" ET PAS HLitRecherchePremier(VITI_COMMUNES, CODE, Table_Apporteur.Commune_déclaration) → le message « Commune de déclaration inconnue [Table_Apporteur.Commune_déclaration] » est affiché
    // Règle d'origine : [Fen_Import_Apporteurs/controles_champs/R11] si PAS (SAI_Fichier = "" _OU_ fFichierExiste(SAI_Fichier) = Faux) ET Table_Apporteur.Contact_fonction <> "" ET PAS HLitRecherchePremier(Contact_fonction, Code, Table_Apporteur.Contact_fonction) → le message « Code fonction du contact inconnu [Table_Apporteur.Contact_fonction] » est affiché
    // Règle d'origine : [Fen_Import_Apporteurs/controles_champs/R12] si PAS (SAI_Fichier = "" _OU_ fFichierExiste(SAI_Fichier) = Faux) ET Table_Apporteur.Zone_viticole <> "" ET PAS HLitRecherchePremier(ZONE_VITICOLE, CODE, Table_Apporteur.Zone_viticole) → le message « Zone viticole inconnue [Table_Apporteur.Zone_viticole] » est affiché
    // Règle d'origine : [Fen_Import_Apporteurs/controles_champs/R13] si PAS (SAI_Fichier = "" _OU_ fFichierExiste(SAI_Fichier) = Faux) ET Table_Apporteur.Raison_sociale = "" → le message « Raison sociale doit être non vide » est affiché
    // Règle d'origine : [Fen_Import_Apporteurs/controles_champs/R14] si PAS (SAI_Fichier = "" _OU_ fFichierExiste(SAI_Fichier) = Faux) ET Table_Apporteur.Adresse_comunication PAS DANS (0, 1) → le message « Adresse communication doit être égal à 0 ou 1 [Table_Apporteur.Adresse_comunication] » est affiché
    // À reprendre : appel Actualiser_Feux
    setMessage("« Actualiser » : à réaliser.");
  }

  async function deverrouillerLesErreursBloquantes() {
    // À reprendre : appel maGestionFeux:Debloquer_TousFeuxRouge
    // À reprendre : appel Gerer_Allumage_Feux
    setMessage("« Déverrouiller les erreurs bloquantes » : à réaliser.");
  }

  return (
    <section className="screen" data-ecran={"Fen_Import_Apporteurs"}>
      <h1>{"Importation des apporteurs"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"Raison_sociale"}</span>
          <input data-testid={"Code"} value={values["Code"] ?? ''} onChange={(event) => change("Code", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Raison sociale"}</span>
          <input data-testid={"Raison_sociale"} value={values["Raison_sociale"] ?? ''} onChange={(event) => change("Raison_sociale", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Type apporteur"}</span>
          <input data-testid={"Type_apporteur"} value={values["Type_apporteur"] ?? ''} onChange={(event) => change("Type_apporteur", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Date naissance AAAAMMJJ"}</span>
          <input data-testid={"Date_naissance"} value={values["Date_naissance"] ?? ''} onChange={(event) => change("Date_naissance", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Site apporteur"}</span>
          <input data-testid={"Site_apporteur"} value={values["Site_apporteur"] ?? ''} onChange={(event) => change("Site_apporteur", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Distillerie apporteuse"}</span>
          <input data-testid={"Distillerie_apporteuse"} value={values["Distillerie_apporteuse"] ?? ''} onChange={(event) => change("Distillerie_apporteuse", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Groupement (code)"}</span>
          <input data-testid={"Groupement_code"} value={values["Groupement_code"] ?? ''} onChange={(event) => change("Groupement_code", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Adresse communication (0=Apporteur,1=Exploitation)"}</span>
          <input data-testid={"Adresse_comunication"} value={values["Adresse_comunication"] ?? ''} onChange={(event) => change("Adresse_comunication", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Nom A"}</span>
          <input data-testid={"Nom_A"} value={values["Nom_A"] ?? ''} onChange={(event) => change("Nom_A", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Prénom A"}</span>
          <input data-testid={"Prénom_A"} value={values["Prénom_A"] ?? ''} onChange={(event) => change("Prénom_A", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Adresse 1 A"}</span>
          <input data-testid={"Adresse_1_A"} value={values["Adresse_1_A"] ?? ''} onChange={(event) => change("Adresse_1_A", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Adresse 2 A"}</span>
          <input data-testid={"Adresse_2_A"} value={values["Adresse_2_A"] ?? ''} onChange={(event) => change("Adresse_2_A", event.target.value)} />
        </label>
        <label className="field">
          <span>{"CP A"}</span>
          <input data-testid={"CP_A"} value={values["CP_A"] ?? ''} onChange={(event) => change("CP_A", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Ville A"}</span>
          <input data-testid={"Ville_A"} value={values["Ville_A"] ?? ''} onChange={(event) => change("Ville_A", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Email A"}</span>
          <input data-testid={"Email_A"} value={values["Email_A"] ?? ''} onChange={(event) => change("Email_A", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Site web A"}</span>
          <input data-testid={"Site_web_A"} value={values["Site_web_A"] ?? ''} onChange={(event) => change("Site_web_A", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Tel 1 A"}</span>
          <input data-testid={"Tel_1_A"} value={values["Tel_1_A"] ?? ''} onChange={(event) => change("Tel_1_A", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Tel 2 A"}</span>
          <input data-testid={"Tel_2_A"} value={values["Tel_2_A"] ?? ''} onChange={(event) => change("Tel_2_A", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Tel portable A"}</span>
          <input data-testid={"Tel_portable_A"} value={values["Tel_portable_A"] ?? ''} onChange={(event) => change("Tel_portable_A", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Fax A"}</span>
          <input data-testid={"Fax_A"} value={values["Fax_A"] ?? ''} onChange={(event) => change("Fax_A", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Nom E"}</span>
          <input data-testid={"Nom_E"} value={values["Nom_E"] ?? ''} onChange={(event) => change("Nom_E", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Adresse 1 E"}</span>
          <input data-testid={"Adresse_1_E"} value={values["Adresse_1_E"] ?? ''} onChange={(event) => change("Adresse_1_E", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Adresse 2 E"}</span>
          <input data-testid={"Adresse_2_E"} value={values["Adresse_2_E"] ?? ''} onChange={(event) => change("Adresse_2_E", event.target.value)} />
        </label>
        <label className="field">
          <span>{"CP E"}</span>
          <input data-testid={"CP_E"} value={values["CP_E"] ?? ''} onChange={(event) => change("CP_E", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Email E"}</span>
          <input data-testid={"Email_E"} value={values["Email_E"] ?? ''} onChange={(event) => change("Email_E", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Site web E"}</span>
          <input data-testid={"Site_web_E"} value={values["Site_web_E"] ?? ''} onChange={(event) => change("Site_web_E", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Tel 1 E"}</span>
          <input data-testid={"Tel_1_E"} value={values["Tel_1_E"] ?? ''} onChange={(event) => change("Tel_1_E", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Tel 2 E"}</span>
          <input data-testid={"Tel_2_E"} value={values["Tel_2_E"] ?? ''} onChange={(event) => change("Tel_2_E", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Tel portable E"}</span>
          <input data-testid={"Tel_portable_E"} value={values["Tel_portable_E"] ?? ''} onChange={(event) => change("Tel_portable_E", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Num_matricule"}</span>
          <input data-testid={"CVI"} value={values["CVI"] ?? ''} onChange={(event) => change("CVI", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Num matricule"}</span>
          <input data-testid={"Num_matricule"} value={values["Num_matricule"] ?? ''} onChange={(event) => change("Num_matricule", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Num TVA"}</span>
          <input data-testid={"Num_TVA"} value={values["Num_TVA"] ?? ''} onChange={(event) => change("Num_TVA", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Num accise"}</span>
          <input data-testid={"Num_accise"} value={values["Num_accise"] ?? ''} onChange={(event) => change("Num_accise", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Num bouileur de cru"}</span>
          <input data-testid={"Num_bouileur_de_cru"} value={values["Num_bouileur_de_cru"] ?? ''} onChange={(event) => change("Num_bouileur_de_cru", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Num SIRET"}</span>
          <input data-testid={"Num_SIRET"} value={values["Num_SIRET"] ?? ''} onChange={(event) => change("Num_SIRET", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Commune déclaration"}</span>
          <input data-testid={"Commune_déclaration"} value={values["Commune_déclaration"] ?? ''} onChange={(event) => change("Commune_déclaration", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Assujéti TVA (0,1)"}</span>
          <input data-testid={"Assujéti_TVA"} value={values["Assujéti_TVA"] ?? ''} onChange={(event) => change("Assujéti_TVA", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Contact nom"}</span>
          <input data-testid={"Contact_nom"} value={values["Contact_nom"] ?? ''} onChange={(event) => change("Contact_nom", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Contact prénom"}</span>
          <input data-testid={"Contact_prénom"} value={values["Contact_prénom"] ?? ''} onChange={(event) => change("Contact_prénom", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Contact tel1"}</span>
          <input data-testid={"Contact_tel1"} value={values["Contact_tel1"] ?? ''} onChange={(event) => change("Contact_tel1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Contact tel2"}</span>
          <input data-testid={"Contact_tel2"} value={values["Contact_tel2"] ?? ''} onChange={(event) => change("Contact_tel2", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Contact tel portable"}</span>
          <input data-testid={"Contact_tel_portable"} value={values["Contact_tel_portable"] ?? ''} onChange={(event) => change("Contact_tel_portable", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Contact email"}</span>
          <input data-testid={"Contact_email"} value={values["Contact_email"] ?? ''} onChange={(event) => change("Contact_email", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Contact fonction"}</span>
          <input data-testid={"Contact_fonction"} value={values["Contact_fonction"] ?? ''} onChange={(event) => change("Contact_fonction", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Contact ad1"}</span>
          <input data-testid={"Contact_ad1"} value={values["Contact_ad1"] ?? ''} onChange={(event) => change("Contact_ad1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Contact ad2"}</span>
          <input data-testid={"Contact_ad2"} value={values["Contact_ad2"] ?? ''} onChange={(event) => change("Contact_ad2", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Contact CP"}</span>
          <input data-testid={"Contact_CP"} value={values["Contact_CP"] ?? ''} onChange={(event) => change("Contact_CP", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Contact ville"}</span>
          <input data-testid={"Contact_ville"} value={values["Contact_ville"] ?? ''} onChange={(event) => change("Contact_ville", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Contact observation"}</span>
          <input data-testid={"Contact_observation"} value={values["Contact_observation"] ?? ''} onChange={(event) => change("Contact_observation", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Zone viticole"}</span>
          <input data-testid={"Zone_viticole"} value={values["Zone_viticole"] ?? ''} onChange={(event) => change("Zone_viticole", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Ville E"}</span>
          <input data-testid={"Ville_E"} value={values["Ville_E"] ?? ''} onChange={(event) => change("Ville_E", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Contact_nom"}</span>
          <input data-testid={"Observation"} value={values["Observation"] ?? ''} onChange={(event) => change("Observation", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Fichiers d'importation apporteur :"}</span>
          <input data-testid={"SAI_Fichier"} value={values["SAI_Fichier"] ?? ''} onChange={(event) => change("SAI_Fichier", event.target.value)} />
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
        <button type="button" data-testid={"Btn_Retour"} onClick={() => void retour()}>
          {"Retour"}
        </button>
        <button type="button" data-testid={"SelFichier"} onClick={() => void selFichier()}>
          {"SelFichier"}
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
