import { useEffect, useState } from 'react';
import { sysParamsValeursGateway } from '../../../entities/sys-params-valeurs';
import { societeGateway } from '../../../entities/societe';
import { sysParamsDefinitionsGateway } from '../../../entities/sys-params-definitions';
import { useGateway } from '../../../shared/di';
import { fermer, navigate } from '../../../shared/router';

/**
 * Écran d'origine Fen_Saisie_Texte (« Saisie de texte »), lot L0 — Socle.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function SaisieDeTexte() {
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

  async function valider() {
    // À reprendre : appel ferme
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
    // À reprendre : appel Actualiser_Feux
    setMessage("« Actualiser » : à réaliser.");
  }

  async function deverrouillerLesErreursBloquantes() {
    // À reprendre : appel maGestionFeux:Debloquer_TousFeuxRouge
    // À reprendre : appel Gerer_Allumage_Feux
    setMessage("« Déverrouiller les erreurs bloquantes » : à réaliser.");
  }

  return (
    <section className="screen" data-ecran={"Fen_Saisie_Texte"}>
      <h1>{"Saisie de texte"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"Champ de saisie"}</span>
          <input data-testid={"Sai_Texte"} value={values["Sai_Texte"] ?? ''} onChange={(event) => change("Sai_Texte", event.target.value)} />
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
