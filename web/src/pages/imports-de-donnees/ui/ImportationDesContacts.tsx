import { useEffect, useState } from 'react';
import { apporteursGateway } from '../../../entities/apporteurs';
import { contactFonctionGateway } from '../../../entities/contact-fonction';
import { sysParamsValeursGateway } from '../../../entities/sys-params-valeurs';
import { sysParamsDefinitionsGateway } from '../../../entities/sys-params-definitions';
import { societeGateway } from '../../../entities/societe';
import { useGateway } from '../../../shared/di';
import { fermer, navigate } from '../../../shared/router';

/**
 * Écran d'origine Importation des contacts (« Importation des contacts »), lot L18 — Imports de données.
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
    // Règle d'origine : [IMP-R1] si Fichier d'importation des contacts = "" _OU_ fFichierExiste(Fichier d'importation des contacts) = Faux → le message « Veuillez sélectionner un fichier d'importation » est affiché
    // Règle d'origine : [IMP-R2] si PAS (Fichier d'importation des contacts = "" _OU_ fFichierExiste(Fichier d'importation des contacts) = Faux) ET Table_Contact.code = "" → le message « Code apporteur vide » est affiché
    // Règle d'origine : [IMP-R3] si PAS (Fichier d'importation des contacts = "" _OU_ fFichierExiste(Fichier d'importation des contacts) = Faux) ET PAS (Table_Contact.code = "") ET PAS HLitRecherchePremier(APPORTEURS, CODE_APPORTEUR, Table_Contact.code) → le message « Code apporteur inexistant [Table_Contact.code] » est affiché
    // Règle d'origine : [IMP-R4] si PAS (Fichier d'importation des contacts = "" _OU_ fFichierExiste(Fichier d'importation des contacts) = Faux) ET Table_Contact.Contact_fonction <> "" ET PAS HLitRecherchePremier(Contact_fonction, Code, Table_Contact.Contact_fonction) → le message « Code fonction du contact inconnu [Table_Contact.Contact_fonction] » est affiché
    // Règle d'origine : [IMP-R5] si PAS (Fichier d'importation des contacts = "" _OU_ fFichierExiste(Fichier d'importation des contacts) = Faux) ET Table_Contact.Invitation_AG PAS DANS (0, 1) → le message « Invitation AG doit être égal à 0 ou 1 [Table_Contact.Invitation_AG] » est affiché
    // À reprendre : dialogue Erreur
    // À reprendre : appel MAJ_fichier_Import
    setMessage("« SelFichier » : à réaliser.");
  }

  async function valider() {
    // Règle d'origine : [IMP-R6] si Dialogue("Confirmez-vous l'importation du fichier contact ?") = 2 → le message « Confirmez-vous l'importation du fichier contact ? » est affiché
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
    // Règle d'origine : [IMP-R1] si Fichier d'importation des contacts = "" _OU_ fFichierExiste(Fichier d'importation des contacts) = Faux → le message « Veuillez sélectionner un fichier d'importation » est affiché
    // Règle d'origine : [IMP-R2] si PAS (Fichier d'importation des contacts = "" _OU_ fFichierExiste(Fichier d'importation des contacts) = Faux) ET Table_Contact.code = "" → le message « Code apporteur vide » est affiché
    // Règle d'origine : [IMP-R3] si PAS (Fichier d'importation des contacts = "" _OU_ fFichierExiste(Fichier d'importation des contacts) = Faux) ET PAS (Table_Contact.code = "") ET PAS HLitRecherchePremier(APPORTEURS, CODE_APPORTEUR, Table_Contact.code) → le message « Code apporteur inexistant [Table_Contact.code] » est affiché
    // Règle d'origine : [IMP-R4] si PAS (Fichier d'importation des contacts = "" _OU_ fFichierExiste(Fichier d'importation des contacts) = Faux) ET Table_Contact.Contact_fonction <> "" ET PAS HLitRecherchePremier(Contact_fonction, Code, Table_Contact.Contact_fonction) → le message « Code fonction du contact inconnu [Table_Contact.Contact_fonction] » est affiché
    // Règle d'origine : [IMP-R5] si PAS (Fichier d'importation des contacts = "" _OU_ fFichierExiste(Fichier d'importation des contacts) = Faux) ET Table_Contact.Invitation_AG PAS DANS (0, 1) → le message « Invitation AG doit être égal à 0 ou 1 [Table_Contact.Invitation_AG] » est affiché
    // À reprendre : appel Actualiser_Feux
    setMessage("« Actualiser » : à réaliser.");
  }

  async function deverrouillerLesErreursBloquantes() {
    // À reprendre : appel maGestionFeux:Debloquer_TousFeuxRouge
    // À reprendre : appel Gerer_Allumage_Feux
    setMessage("« Déverrouiller les erreurs bloquantes » : à réaliser.");
  }

  return (
    <section className="screen" data-page={"importation-des-contacts"}>
      <h1>{"Importation des contacts"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"nom"}</span>
          <input value={values["Code"] ?? ''} onChange={(event) => change("Code", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Contact nom"}</span>
          <input value={values["nom"] ?? ''} onChange={(event) => change("nom", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Contact prénom"}</span>
          <input value={values["prénom"] ?? ''} onChange={(event) => change("prénom", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Contact tel1"}</span>
          <input value={values["tel1"] ?? ''} onChange={(event) => change("tel1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Contact tel2"}</span>
          <input value={values["tel2"] ?? ''} onChange={(event) => change("tel2", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Contact tel portable"}</span>
          <input value={values["tel_portable"] ?? ''} onChange={(event) => change("tel_portable", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Contact email"}</span>
          <input value={values["Contact_email"] ?? ''} onChange={(event) => change("Contact_email", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Contact fonction"}</span>
          <input value={values["Contact_fonction"] ?? ''} onChange={(event) => change("Contact_fonction", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Contact ad1"}</span>
          <input value={values["ad1"] ?? ''} onChange={(event) => change("ad1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Contact ad2"}</span>
          <input value={values["ad2"] ?? ''} onChange={(event) => change("ad2", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Contact CP"}</span>
          <input value={values["CP"] ?? ''} onChange={(event) => change("CP", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Contact ville"}</span>
          <input value={values["Ville"] ?? ''} onChange={(event) => change("Ville", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Contact observation"}</span>
          <input value={values["observation"] ?? ''} onChange={(event) => change("observation", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Contact Matricule"}</span>
          <input value={values["Matricule"] ?? ''} onChange={(event) => change("Matricule", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Invitation AG (0/1)"}</span>
          <input value={values["Invitation_AG"] ?? ''} onChange={(event) => change("Invitation_AG", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Fichiers d'importation apporteur :"}</span>
          <input value={values["SAI_Fichier"] ?? ''} onChange={(event) => change("SAI_Fichier", event.target.value)} />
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
        <button type="button" onClick={() => void retour()}>
          {"Retour"}
        </button>
        <button type="button" onClick={() => void selFichier()}>
          {"SelFichier"}
        </button>
        <button type="button" onClick={() => void valider()}>
          {"Valider"}
        </button>
        <button type="button" onClick={() => void fermerAction()}>
          {"Fermer"}
        </button>
        <button type="button" onClick={() => void btnDetail()}>
          {"Détail des messages"}
        </button>
        <button type="button" onClick={() => void actualiser()}>
          {"Actualiser"}
        </button>
        <button type="button" onClick={() => void deverrouillerLesErreursBloquantes()}>
          {"Déverrouiller les erreurs bloquantes"}
        </button>
      </div>
      {message && <p className="message">{message}</p>}
    </section>
  );
}
