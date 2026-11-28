import { useEffect, useState } from 'react';
import { apporteursGateway } from '../../../entities/apporteurs';
import { contactFonctionGateway } from '../../../entities/contact-fonction';
import { sysParamsValeursGateway } from '../../../entities/sys-params-valeurs';
import { sysParamsDefinitionsGateway } from '../../../entities/sys-params-definitions';
import { societeGateway } from '../../../entities/societe';
import { useGateway } from '../../../shared/di';
import { fermer, navigate } from '../../../shared/router';

/**
 * Écran d'origine Fen_Import_Contacts (« Importation des contacts »), lot L18 — Imports de données.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function ImportationDesContacts() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');
  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));
  const apporteurs = useGateway(apporteursGateway);
  const contactFonction = useGateway(contactFonctionGateway);
  const sysParamsValeurs = useGateway(sysParamsValeursGateway);
  const sysParamsDefinitions = useGateway(sysParamsDefinitionsGateway);
  const societe = useGateway(societeGateway);
  // Lignes lues à l'ouverture, par chemin d'API.
  const [lists, setLists] = useState<Record<string, Array<Record<string, unknown>>>>({});

  useEffect(() => {
    const sources: Array<[string, () => Promise<unknown[]>]> = [["/apporteurs", () => apporteurs.list()], ["/contact_fonction", () => contactFonction.list()], ["/sys_params_valeurs", () => sysParamsValeurs.list()], ["/sys_params_definitions", () => sysParamsDefinitions.list()], ["/societe", () => societe.list()]];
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
    // Règle d'origine : [Fen_Import_Contacts/controles_champs/R1] si SAI_Fichier = "" _OU_ fFichierExiste(SAI_Fichier) = Faux → le message « Veuillez sélectionner un fichier d'importation » est affiché
    // Règle d'origine : [Fen_Import_Contacts/controles_champs/R2] si PAS (SAI_Fichier = "" _OU_ fFichierExiste(SAI_Fichier) = Faux) ET Table_Contact.code = "" → le message « Code apporteur vide » est affiché
    // Règle d'origine : [Fen_Import_Contacts/controles_champs/R3] si PAS (SAI_Fichier = "" _OU_ fFichierExiste(SAI_Fichier) = Faux) ET PAS (Table_Contact.code = "") ET PAS HLitRecherchePremier(APPORTEURS, CODE_APPORTEUR, Table_Contact.code) → le message « Code apporteur inexistant [Table_Contact.code] » est affiché
    // Règle d'origine : [Fen_Import_Contacts/controles_champs/R4] si PAS (SAI_Fichier = "" _OU_ fFichierExiste(SAI_Fichier) = Faux) ET Table_Contact.Contact_fonction <> "" ET PAS HLitRecherchePremier(Contact_fonction, Code, Table_Contact.Contact_fonction) → le message « Code fonction du contact inconnu [Table_Contact.Contact_fonction] » est affiché
    // Règle d'origine : [Fen_Import_Contacts/controles_champs/R5] si PAS (SAI_Fichier = "" _OU_ fFichierExiste(SAI_Fichier) = Faux) ET Table_Contact.Invitation_AG PAS DANS (0, 1) → le message « Invitation AG doit être égal à 0 ou 1 [Table_Contact.Invitation_AG] » est affiché
    // À reprendre : dialogue Erreur
    // À reprendre : appel MAJ_fichier_Import
    setMessage("« SelFichier » : à réaliser.");
  }

  async function valider() {
    // Règle d'origine : [Fen_Import_Contacts/RAD_VALIDE/R1] si Dialogue("Confirmez-vous l'importation du fichier contact ?") = 2 → le message « Confirmez-vous l'importation du fichier contact ? » est affiché
    // À reprendre : création CONTACTS (ligne ou valeurs à déterminer)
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
    // Règle d'origine : [Fen_Import_Contacts/controles_champs/R1] si SAI_Fichier = "" _OU_ fFichierExiste(SAI_Fichier) = Faux → le message « Veuillez sélectionner un fichier d'importation » est affiché
    // Règle d'origine : [Fen_Import_Contacts/controles_champs/R2] si PAS (SAI_Fichier = "" _OU_ fFichierExiste(SAI_Fichier) = Faux) ET Table_Contact.code = "" → le message « Code apporteur vide » est affiché
    // Règle d'origine : [Fen_Import_Contacts/controles_champs/R3] si PAS (SAI_Fichier = "" _OU_ fFichierExiste(SAI_Fichier) = Faux) ET PAS (Table_Contact.code = "") ET PAS HLitRecherchePremier(APPORTEURS, CODE_APPORTEUR, Table_Contact.code) → le message « Code apporteur inexistant [Table_Contact.code] » est affiché
    // Règle d'origine : [Fen_Import_Contacts/controles_champs/R4] si PAS (SAI_Fichier = "" _OU_ fFichierExiste(SAI_Fichier) = Faux) ET Table_Contact.Contact_fonction <> "" ET PAS HLitRecherchePremier(Contact_fonction, Code, Table_Contact.Contact_fonction) → le message « Code fonction du contact inconnu [Table_Contact.Contact_fonction] » est affiché
    // Règle d'origine : [Fen_Import_Contacts/controles_champs/R5] si PAS (SAI_Fichier = "" _OU_ fFichierExiste(SAI_Fichier) = Faux) ET Table_Contact.Invitation_AG PAS DANS (0, 1) → le message « Invitation AG doit être égal à 0 ou 1 [Table_Contact.Invitation_AG] » est affiché
    // À reprendre : appel Actualiser_Feux
    setMessage("« Actualiser » : à réaliser.");
  }

  async function deverrouillerLesErreursBloquantes() {
    // À reprendre : appel maGestionFeux:Debloquer_TousFeuxRouge
    // À reprendre : appel Gerer_Allumage_Feux
    setMessage("« Déverrouiller les erreurs bloquantes » : à réaliser.");
  }

  return (
    <section className="screen" data-ecran={"Fen_Import_Contacts"}>
      <h1>{"Importation des contacts"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"nom"}</span>
          <input data-testid={"Code"} value={values["Code"] ?? ''} onChange={(event) => change("Code", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Contact nom"}</span>
          <input data-testid={"nom"} value={values["nom"] ?? ''} onChange={(event) => change("nom", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Contact prénom"}</span>
          <input data-testid={"prénom"} value={values["prénom"] ?? ''} onChange={(event) => change("prénom", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Contact tel1"}</span>
          <input data-testid={"tel1"} value={values["tel1"] ?? ''} onChange={(event) => change("tel1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Contact tel2"}</span>
          <input data-testid={"tel2"} value={values["tel2"] ?? ''} onChange={(event) => change("tel2", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Contact tel portable"}</span>
          <input data-testid={"tel_portable"} value={values["tel_portable"] ?? ''} onChange={(event) => change("tel_portable", event.target.value)} />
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
          <input data-testid={"ad1"} value={values["ad1"] ?? ''} onChange={(event) => change("ad1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Contact ad2"}</span>
          <input data-testid={"ad2"} value={values["ad2"] ?? ''} onChange={(event) => change("ad2", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Contact CP"}</span>
          <input data-testid={"CP"} value={values["CP"] ?? ''} onChange={(event) => change("CP", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Contact ville"}</span>
          <input data-testid={"Ville"} value={values["Ville"] ?? ''} onChange={(event) => change("Ville", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Contact observation"}</span>
          <input data-testid={"observation"} value={values["observation"] ?? ''} onChange={(event) => change("observation", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Contact Matricule"}</span>
          <input data-testid={"Matricule"} value={values["Matricule"] ?? ''} onChange={(event) => change("Matricule", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Invitation AG (0/1)"}</span>
          <input data-testid={"Invitation_AG"} value={values["Invitation_AG"] ?? ''} onChange={(event) => change("Invitation_AG", event.target.value)} />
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
