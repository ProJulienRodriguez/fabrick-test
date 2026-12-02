import { useEffect, useState } from 'react';
import { sysParamsValeursGateway } from '../../../entities/sys-params-valeurs';
import { societeGateway } from '../../../entities/societe';
import { sysParamsDefinitionsGateway } from '../../../entities/sys-params-definitions';
import { useGateway } from '../../../shared/di';
import { fermer, navigate } from '../../../shared/router';

/**
 * Écran d'origine Importation des collectes (« Importation des collectes »), lot L18 — Imports de données.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function ImportationDesCollectes() {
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
    // Règle d'origine : [IMP-R31] si sFichier_Import = "" _OU_ fFichierExiste(sFichier_Import) = Faux → le message « Veuillez sélectionner un fichier d'importation » est affiché
    // Règle d'origine : [IMP-R32] si PAS (sFichier_Import = "" _OU_ fFichierExiste(sFichier_Import) = Faux) ET IDAPPORTEURS = 0 → le message « Ligne : [nLigne] [Raison_sociale] CVI : [CVI] inconnu » est affiché
    // Règle d'origine : [IMP-R33] si PAS (sFichier_Import = "" _OU_ fFichierExiste(sFichier_Import) = Faux) ET PAS (IDAPPORTEURS = 0) ET HLitRecherchePremier(sdCVI_EN_DOUBLON, "CVI", CVI) → le message « Ligne : [nLigne] [Raison_sociale] CVI : [CVI] en doublon dans les apporteurs » est affiché
    // À reprendre : dialogue fSélecteur (ouverture d'un fichier)
    // À reprendre : appel MAJ_Fichier_Import
    setMessage("« BTN_SEL » : à réaliser.");
  }

  async function valider() {
    // Règle d'origine : [IMP-R34] si Dialogue("Confirmez-vous l'importation des collectes ?") = 2 → le message « Confirmez-vous l'importation des collectes ? » est affiché
    // Règle d'origine : [COM-R11] si HFichierExiste(Fichier) ET PAS WL.Henregistre(Fichier) → le message « [22] » est affiché
    // À reprendre : suppression BASE_PAIEMENT_COLLECTE (ligne ou valeurs à déterminer)
    // À reprendre : dialogue Dialogue
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue Info
    // À reprendre : appel RAD_VALIDE
    fermer();
  }

  async function fermerAction() {
    // À reprendre : appel ferme
    fermer();
  }

  async function btnDetail() {
    // Règle d'origine : [IMP-R31] si sFichier_Import = "" _OU_ fFichierExiste(sFichier_Import) = Faux → le message « Veuillez sélectionner un fichier d'importation » est affiché
    // Règle d'origine : [IMP-R32] si PAS (sFichier_Import = "" _OU_ fFichierExiste(sFichier_Import) = Faux) ET IDAPPORTEURS = 0 → le message « Ligne : [nLigne] [Raison_sociale] CVI : [CVI] inconnu » est affiché
    // Règle d'origine : [IMP-R33] si PAS (sFichier_Import = "" _OU_ fFichierExiste(sFichier_Import) = Faux) ET PAS (IDAPPORTEURS = 0) ET HLitRecherchePremier(sdCVI_EN_DOUBLON, "CVI", CVI) → le message « Ligne : [nLigne] [Raison_sociale] CVI : [CVI] en doublon dans les apporteurs » est affiché
    // À reprendre : appel controles_champs
    // À reprendre : appel maGestionFeux:AfficheDetail
    // À reprendre : appel Gerer_Allumage_Feux
    navigate("detail-des-messages");
  }

  async function actualiser() {
    // Règle d'origine : [IMP-R31] si sFichier_Import = "" _OU_ fFichierExiste(sFichier_Import) = Faux → le message « Veuillez sélectionner un fichier d'importation » est affiché
    // Règle d'origine : [IMP-R32] si PAS (sFichier_Import = "" _OU_ fFichierExiste(sFichier_Import) = Faux) ET IDAPPORTEURS = 0 → le message « Ligne : [nLigne] [Raison_sociale] CVI : [CVI] inconnu » est affiché
    // Règle d'origine : [IMP-R33] si PAS (sFichier_Import = "" _OU_ fFichierExiste(sFichier_Import) = Faux) ET PAS (IDAPPORTEURS = 0) ET HLitRecherchePremier(sdCVI_EN_DOUBLON, "CVI", CVI) → le message « Ligne : [nLigne] [Raison_sociale] CVI : [CVI] en doublon dans les apporteurs » est affiché
    // À reprendre : appel Actualiser_Feux
    setMessage("« Actualiser » : à réaliser.");
  }

  async function deverrouillerLesErreursBloquantes() {
    // Règle d'origine : [IMP-R31] si sFichier_Import = "" _OU_ fFichierExiste(sFichier_Import) = Faux → le message « Veuillez sélectionner un fichier d'importation » est affiché
    // Règle d'origine : [IMP-R32] si PAS (sFichier_Import = "" _OU_ fFichierExiste(sFichier_Import) = Faux) ET IDAPPORTEURS = 0 → le message « Ligne : [nLigne] [Raison_sociale] CVI : [CVI] inconnu » est affiché
    // Règle d'origine : [IMP-R33] si PAS (sFichier_Import = "" _OU_ fFichierExiste(sFichier_Import) = Faux) ET PAS (IDAPPORTEURS = 0) ET HLitRecherchePremier(sdCVI_EN_DOUBLON, "CVI", CVI) → le message « Ligne : [nLigne] [Raison_sociale] CVI : [CVI] en doublon dans les apporteurs » est affiché
    // À reprendre : appel controles_champs
    // À reprendre : appel maGestionFeux:Debloquer_TousFeuxRouge
    // À reprendre : appel Gerer_Allumage_Feux
    setMessage("« Déverrouiller les erreurs bloquantes » : à réaliser.");
  }

  return (
    <section className="screen" data-page={"importation-des-collectes"}>
      <h1>{"Importation des collectes"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"Fichier :"}</span>
          <input value={values["SAI_FIC"] ?? ''} onChange={(event) => change("SAI_FIC", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Raison_sociale"}</span>
          <input value={values["CVI"] ?? ''} onChange={(event) => change("CVI", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Raison sociale"}</span>
          <input value={values["Raison_sociale"] ?? ''} onChange={(event) => change("Raison_sociale", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Tarif"}</span>
          <input value={values["Tarif"] ?? ''} onChange={(event) => change("Tarif", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant"}</span>
          <input value={values["Montant"] ?? ''} onChange={(event) => change("Montant", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDAPPORTEURS"}</span>
          <input value={values["IDAPPORTEURS"] ?? ''} onChange={(event) => change("IDAPPORTEURS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool"}</span>
          <input value={values["Alcool"] ?? ''} onChange={(event) => change("Alcool", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" checked={values["Int_Raz_Collecte"] === 'true'} onChange={(event) => change("Int_Raz_Collecte", String(event.target.checked))} />
          {"Interrupteur"}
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
        <button type="button" onClick={() => void btnSel()}>
          {"Sélectionner le fichier"}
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
