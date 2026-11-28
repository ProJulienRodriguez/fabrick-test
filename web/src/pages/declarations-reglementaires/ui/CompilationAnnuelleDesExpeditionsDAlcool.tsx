import { useEffect, useState } from 'react';
import { sysParamsValeursGateway } from '../../../entities/sys-params-valeurs';
import { societeGateway } from '../../../entities/societe';
import { sysParamsDefinitionsGateway } from '../../../entities/sys-params-definitions';
import { useGateway } from '../../../shared/di';
import { fermer, navigate } from '../../../shared/router';

/**
 * Écran d'origine Fen_Export_Sorties (« Compilation annuelle des expéditions d'alcool FranceAgrimer »), lot L3 — Déclarations réglementaires.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function CompilationAnnuelleDesExpeditionsDAlcool() {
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

  async function visualiser() {
    // À reprendre : appel RAD_AFFICHE
    setMessage("« Visualiser » : à réaliser.");
  }

  async function exporter() {
    setMessage("« Exporter » : à réaliser.");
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
    <section className="screen" data-ecran={"Fen_Export_Sorties"}>
      <h1>{"Compilation annuelle des expéditions d'alcool FranceAgrimer"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"Campagne :"}</span>
          <input data-testid={"Sai_campagne"} value={values["Sai_campagne"] ?? ''} onChange={(event) => change("Sai_campagne", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Période du :"}</span>
          <input data-testid={"Sai_Date_Du"} value={values["Sai_Date_Du"] ?? ''} onChange={(event) => change("Sai_Date_Du", event.target.value)} />
        </label>
        <label className="field">
          <span>{"au"}</span>
          <input data-testid={"Sai_Date_Au"} value={values["Sai_Date_Au"] ?? ''} onChange={(event) => change("Sai_Date_Au", event.target.value)} />
        </label>
        <label className="field">
          <span>{"CAMPAGNE"}</span>
          <input data-testid={"CAMPAGNE"} value={values["CAMPAGNE"] ?? ''} onChange={(event) => change("CAMPAGNE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"DATE"}</span>
          <input data-testid={"DATE_MVT"} value={values["DATE_MVT"] ?? ''} onChange={(event) => change("DATE_MVT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"DISTILLERIE"}</span>
          <input data-testid={"NOMSITES_DISTILLERIES"} value={values["NOMSITES_DISTILLERIES"] ?? ''} onChange={(event) => change("NOMSITES_DISTILLERIES", event.target.value)} />
        </label>
        <label className="field">
          <span>{"N° DIE SOUS ENTREPROSITAIRE"}</span>
          <input data-testid={"DIESOUS_ENTREPOSITAIRE"} value={values["DIESOUS_ENTREPOSITAIRE"] ?? ''} onChange={(event) => change("DIESOUS_ENTREPOSITAIRE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"DISTILLERIE SOUS ENTREPOSITAIRE"}</span>
          <input data-testid={"NOMSOUS_ENTREPOSITAIRE"} value={values["NOMSOUS_ENTREPOSITAIRE"] ?? ''} onChange={(event) => change("NOMSOUS_ENTREPOSITAIRE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"NUMERO DAE"}</span>
          <input data-testid={"NUM_DAE"} value={values["NUM_DAE"] ?? ''} onChange={(event) => change("NUM_DAE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"STE COM° ou Acheteur"}</span>
          <input data-testid={"CLIENT"} value={values["CLIENT"] ?? ''} onChange={(event) => change("CLIENT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"PRODUIT"}</span>
          <input data-testid={"PRODUIT"} value={values["PRODUIT"] ?? ''} onChange={(event) => change("PRODUIT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"VOLUME EN HL à 20°"}</span>
          <input data-testid={"VOLUME"} value={values["VOLUME"] ?? ''} onChange={(event) => change("VOLUME", event.target.value)} />
        </label>
        <label className="field">
          <span>{"DEGRE"}</span>
          <input data-testid={"DEGRE"} value={values["DEGRE"] ?? ''} onChange={(event) => change("DEGRE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"VOLUME EN HLAP"}</span>
          <input data-testid={"VOLUMEAP"} value={values["VOLUMEAP"] ?? ''} onChange={(event) => change("VOLUMEAP", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Req_Table_OPERATIONS_LIGNES.IDDESTINATAIRE CLIENTS.IDCLIENTS.RAISON_SOCIALE"}</span>
          <input data-testid={"DESTINATAIRE"} value={values["DESTINATAIRE"] ?? ''} onChange={(event) => change("DESTINATAIRE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"CAMPAGNE_1"}</span>
          <input data-testid={"CAMPAGNE_1"} value={values["CAMPAGNE_1"] ?? ''} onChange={(event) => change("CAMPAGNE_1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"N° DIE"}</span>
          <input data-testid={"DIESITES_DISTILLERIES"} value={values["DIESITES_DISTILLERIES"] ?? ''} onChange={(event) => change("DIESITES_DISTILLERIES", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Site apporteur :"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"IDSITES_DISTILLERIES"} value={values["IDSITES_DISTILLERIES"] ?? ''} onChange={(event) => change("IDSITES_DISTILLERIES", event.target.value)}>
            <option value="">—</option>
          </select>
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
        <button type="button" data-testid={"Btn_Voir"} onClick={() => void visualiser()}>
          {"Visualiser"}
        </button>
        <button type="button" data-testid={"Exporter"} onClick={() => void exporter()}>
          {"Exporter"}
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
