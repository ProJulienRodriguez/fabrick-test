import { useEffect, useState } from 'react';
import { sysParamsValeursGateway } from '../../../entities/sys-params-valeurs';
import { societeGateway } from '../../../entities/societe';
import { sysParamsDefinitionsGateway } from '../../../entities/sys-params-definitions';
import { useGateway } from '../../../shared/di';
import { fermer, navigate } from '../../../shared/router';

/**
 * Écran d'origine Fen_Import_Collecte (« Importation des collectes »), lot L18 — Imports de données.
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
    // Règle d'origine : [Fen_Import_Collecte/controles_champs/R1] si sFichier_Import = "" _OU_ fFichierExiste(sFichier_Import) = Faux → le message « Veuillez sélectionner un fichier d'importation » est affiché
    // Règle d'origine : [Fen_Import_Collecte/controles_champs/R2] si PAS (sFichier_Import = "" _OU_ fFichierExiste(sFichier_Import) = Faux) ET IDAPPORTEURS = 0 → le message « Ligne : [nLigne] [Raison_sociale] CVI : [CVI] inconnu » est affiché
    // Règle d'origine : [Fen_Import_Collecte/controles_champs/R3] si PAS (sFichier_Import = "" _OU_ fFichierExiste(sFichier_Import) = Faux) ET PAS (IDAPPORTEURS = 0) ET HLitRecherchePremier(sdCVI_EN_DOUBLON, "CVI", CVI) → le message « Ligne : [nLigne] [Raison_sociale] CVI : [CVI] en doublon dans les apporteurs » est affiché
    // À reprendre : dialogue fSélecteur (ouverture d'un fichier)
    // À reprendre : appel MAJ_Fichier_Import
    setMessage("« BTN_SEL » : à réaliser.");
  }

  async function valider() {
    // Règle d'origine : [Fen_Import_Collecte/RAD_VALIDE/R1] si Dialogue("Confirmez-vous l'importation des collectes ?") = 2 → le message « Confirmez-vous l'importation des collectes ? » est affiché
    // Règle d'origine : [Surcharge_WL/HEnregistre/R1] si HFichierExiste(Fichier) ET PAS WL.Henregistre(Fichier) → le message « [22] » est affiché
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
    // Règle d'origine : [Fen_Import_Collecte/controles_champs/R1] si sFichier_Import = "" _OU_ fFichierExiste(sFichier_Import) = Faux → le message « Veuillez sélectionner un fichier d'importation » est affiché
    // Règle d'origine : [Fen_Import_Collecte/controles_champs/R2] si PAS (sFichier_Import = "" _OU_ fFichierExiste(sFichier_Import) = Faux) ET IDAPPORTEURS = 0 → le message « Ligne : [nLigne] [Raison_sociale] CVI : [CVI] inconnu » est affiché
    // Règle d'origine : [Fen_Import_Collecte/controles_champs/R3] si PAS (sFichier_Import = "" _OU_ fFichierExiste(sFichier_Import) = Faux) ET PAS (IDAPPORTEURS = 0) ET HLitRecherchePremier(sdCVI_EN_DOUBLON, "CVI", CVI) → le message « Ligne : [nLigne] [Raison_sociale] CVI : [CVI] en doublon dans les apporteurs » est affiché
    // À reprendre : appel controles_champs
    // À reprendre : appel maGestionFeux:AfficheDetail
    // À reprendre : appel Gerer_Allumage_Feux
    navigate("detail-des-messages");
  }

  async function actualiser() {
    // Règle d'origine : [Fen_Import_Collecte/controles_champs/R1] si sFichier_Import = "" _OU_ fFichierExiste(sFichier_Import) = Faux → le message « Veuillez sélectionner un fichier d'importation » est affiché
    // Règle d'origine : [Fen_Import_Collecte/controles_champs/R2] si PAS (sFichier_Import = "" _OU_ fFichierExiste(sFichier_Import) = Faux) ET IDAPPORTEURS = 0 → le message « Ligne : [nLigne] [Raison_sociale] CVI : [CVI] inconnu » est affiché
    // Règle d'origine : [Fen_Import_Collecte/controles_champs/R3] si PAS (sFichier_Import = "" _OU_ fFichierExiste(sFichier_Import) = Faux) ET PAS (IDAPPORTEURS = 0) ET HLitRecherchePremier(sdCVI_EN_DOUBLON, "CVI", CVI) → le message « Ligne : [nLigne] [Raison_sociale] CVI : [CVI] en doublon dans les apporteurs » est affiché
    // À reprendre : appel Actualiser_Feux
    setMessage("« Actualiser » : à réaliser.");
  }

  async function deverrouillerLesErreursBloquantes() {
    // Règle d'origine : [Fen_Import_Collecte/controles_champs/R1] si sFichier_Import = "" _OU_ fFichierExiste(sFichier_Import) = Faux → le message « Veuillez sélectionner un fichier d'importation » est affiché
    // Règle d'origine : [Fen_Import_Collecte/controles_champs/R2] si PAS (sFichier_Import = "" _OU_ fFichierExiste(sFichier_Import) = Faux) ET IDAPPORTEURS = 0 → le message « Ligne : [nLigne] [Raison_sociale] CVI : [CVI] inconnu » est affiché
    // Règle d'origine : [Fen_Import_Collecte/controles_champs/R3] si PAS (sFichier_Import = "" _OU_ fFichierExiste(sFichier_Import) = Faux) ET PAS (IDAPPORTEURS = 0) ET HLitRecherchePremier(sdCVI_EN_DOUBLON, "CVI", CVI) → le message « Ligne : [nLigne] [Raison_sociale] CVI : [CVI] en doublon dans les apporteurs » est affiché
    // À reprendre : appel controles_champs
    // À reprendre : appel maGestionFeux:Debloquer_TousFeuxRouge
    // À reprendre : appel Gerer_Allumage_Feux
    setMessage("« Déverrouiller les erreurs bloquantes » : à réaliser.");
  }

  return (
    <section className="screen" data-ecran={"Fen_Import_Collecte"}>
      <h1>{"Importation des collectes"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"Fichier :"}</span>
          <input data-testid={"SAI_FIC"} value={values["SAI_FIC"] ?? ''} onChange={(event) => change("SAI_FIC", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Raison_sociale"}</span>
          <input data-testid={"CVI"} value={values["CVI"] ?? ''} onChange={(event) => change("CVI", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Raison sociale"}</span>
          <input data-testid={"Raison_sociale"} value={values["Raison_sociale"] ?? ''} onChange={(event) => change("Raison_sociale", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Tarif"}</span>
          <input data-testid={"Tarif"} value={values["Tarif"] ?? ''} onChange={(event) => change("Tarif", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant"}</span>
          <input data-testid={"Montant"} value={values["Montant"] ?? ''} onChange={(event) => change("Montant", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDAPPORTEURS"}</span>
          <input data-testid={"IDAPPORTEURS"} value={values["IDAPPORTEURS"] ?? ''} onChange={(event) => change("IDAPPORTEURS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool"}</span>
          <input data-testid={"Alcool"} value={values["Alcool"] ?? ''} onChange={(event) => change("Alcool", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"Int_Raz_Collecte"} checked={values["Int_Raz_Collecte"] === 'true'} onChange={(event) => change("Int_Raz_Collecte", String(event.target.checked))} />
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
        <button type="button" data-testid={"BTN_SEL"} onClick={() => void btnSel()}>
          {"BTN_SEL"}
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
