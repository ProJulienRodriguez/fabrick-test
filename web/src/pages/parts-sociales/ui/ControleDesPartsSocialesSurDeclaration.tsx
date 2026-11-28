import { useEffect, useState } from 'react';
import { sysParamsValeursGateway } from '../../../entities/sys-params-valeurs';
import { societeGateway } from '../../../entities/societe';
import { sysParamsDefinitionsGateway } from '../../../entities/sys-params-definitions';
import { useGateway } from '../../../shared/di';
import { fermer, navigate } from '../../../shared/router';

/**
 * Écran d'origine Fen_Parts_Controle_Sur_DR (« Contrôle des parts sociales sur déclaration de récolte »), lot L11 — Parts sociales.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function ControleDesPartsSocialesSurDeclaration() {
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

  async function selectionSurApporteurs() {
    // À reprendre : appel sql.Convertir_FiltreIn_EN_Enumeration
    // À reprendre : appel Menu_APPORTEURS_Modal
    // À reprendre : appel sql.Convertir_Enumeration_EN_FiltreIn
    navigate("liste-des-apporteurs");
  }

  async function visualiser() {
    // Règle d'origine : [Fen_Parts_Controle_Sur_DR/RAD_AFFICHE/R1] si Sai_Nombre_Recolte = 0 → le traitement est interrompu
    // Règle d'origine : [Fen_Parts_Controle_Sur_DR/RAD_AFFICHE/R2] si Sai_Part_Pour_Volume = 0 → le traitement est interrompu
    // À reprendre : appel RAD_AFFICHE
    setMessage("« Visualiser » : à réaliser.");
  }

  async function valider() {
    // À reprendre : appel RAD_VALIDE
    setMessage("« Valider » : à réaliser.");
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
    // À reprendre : appel Actualiser_Feux
    setMessage("« Actualiser » : à réaliser.");
  }

  async function deverrouillerLesErreursBloquantes() {
    // À reprendre : appel maGestionFeux:Debloquer_TousFeuxRouge
    // À reprendre : appel Gerer_Allumage_Feux
    setMessage("« Déverrouiller les erreurs bloquantes » : à réaliser.");
  }

  return (
    <section className="screen" data-ecran={"Fen_Parts_Controle_Sur_DR"}>
      <h1>{"Contrôle des parts sociales sur déclaration de récolte"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"Nombre de campagne(s) à prendre en compte :"}</span>
          <input data-testid={"Sai_Nombre_Recolte"} value={values["Sai_Nombre_Recolte"] ?? ''} onChange={(event) => change("Sai_Nombre_Recolte", event.target.value)} />
        </label>
        <label className="field">
          <span>{"1 part pour"}</span>
          <input data-testid={"Sai_Part_Pour_Volume"} value={values["Sai_Part_Pour_Volume"] ?? ''} onChange={(event) => change("Sai_Part_Pour_Volume", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Sélecteur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Sel"} value={values["Sel"] ?? ''} onChange={(event) => change("Sel", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"NIDAPPORTEURS"}</span>
          <input data-testid={"nIDAPPORTEURS"} value={values["nIDAPPORTEURS"] ?? ''} onChange={(event) => change("nIDAPPORTEURS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Code apporteur"}</span>
          <input data-testid={"sCodeApporteur"} value={values["sCodeApporteur"] ?? ''} onChange={(event) => change("sCodeApporteur", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Raison sociale"}</span>
          <input data-testid={"sRAISON_SOCIALE"} value={values["sRAISON_SOCIALE"] ?? ''} onChange={(event) => change("sRAISON_SOCIALE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Parts"}</span>
          <input data-testid={"nNbreParts"} value={values["nNbreParts"] ?? ''} onChange={(event) => change("nNbreParts", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Volume DR moyen"}</span>
          <input data-testid={"mVolumeDR"} value={values["mVolumeDR"] ?? ''} onChange={(event) => change("mVolumeDR", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Volume dépassement"}</span>
          <input data-testid={"mVolumeDepassement"} value={values["mVolumeDepassement"] ?? ''} onChange={(event) => change("mVolumeDepassement", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Volume manquant"}</span>
          <input data-testid={"mVolumeManquant"} value={values["mVolumeManquant"] ?? ''} onChange={(event) => change("mVolumeManquant", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Parts dépassement"}</span>
          <input data-testid={"nNbrePartsDepassement"} value={values["nNbrePartsDepassement"] ?? ''} onChange={(event) => change("nNbrePartsDepassement", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Parts manquante"}</span>
          <input data-testid={"nNbrePartsManquant"} value={values["nNbrePartsManquant"] ?? ''} onChange={(event) => change("nNbrePartsManquant", event.target.value)} />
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
