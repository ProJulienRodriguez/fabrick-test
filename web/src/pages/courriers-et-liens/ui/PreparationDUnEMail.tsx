import { useEffect, useState } from 'react';
import { sysCompteurJDBGateway } from '../../../entities/sys-compteurjdb';
import { useGateway } from '../../../shared/di';
import { fermer } from '../../../shared/router';

/**
 * Écran d'origine FEN_RedactionEMail (« Préparation d'un E-Mail »), lot L9 — Courriers et liens.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function PreparationDUnEMail() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');
  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));
  const sysCompteurJDB = useGateway(sysCompteurJDBGateway);
  // Lignes lues à l'ouverture, par chemin d'API.
  const [lists, setLists] = useState<Record<string, Array<Record<string, unknown>>>>({});

  useEffect(() => {
    const sources: Array<[string, () => Promise<unknown[]>]> = [["/sys_compteurjdb", () => sysCompteurJDB.list()]];
    for (const [path, load] of sources) {
      load()
        .then((found) => setLists((current) => ({ ...current, [path]: found as Array<Record<string, unknown>> })))
        .catch((cause: Error) => setMessage(cause.message));
    }
  }, []);

  async function annuler() {
    // À reprendre : appel ferme
    fermer();
  }

  async function valider() {
    // Règle d'origine : [FEN_RedactionEMail/ControleSaisie/R1] si position(sTempCorps, tab) > 0 _OU_ Position(sTempCorps, TAB) → `controleSaisie` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : modification EMAIL_EDITON (ligne ou valeurs à déterminer)
    // À reprendre : création EMAIL_EDITON (ligne ou valeurs à déterminer)
    // À reprendre : dialogue Dialogue
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue erreur
    // À reprendre : appel Valider
    fermer();
  }

  async function masquerLesMotsCle() {
    // À reprendre : appel Gere_Affichage_Mots_cle
    setMessage("« Masquer les mots-clé >> » : à réaliser.");
  }

  return (
    <section className="screen" data-ecran={"FEN_RedactionEMail"}>
      <h1>{"Préparation d'un E-Mail"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"Corps de l'E-Mail :"}</span>
          <input data-testid={"SAI_CorpsEmail"} value={values["SAI_CorpsEmail"] ?? ''} onChange={(event) => change("SAI_CorpsEmail", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Objet de l'E-Mail :"}</span>
          <input data-testid={"SAI_Objet"} value={values["SAI_Objet"] ?? ''} onChange={(event) => change("SAI_Objet", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Libelle"}</span>
          <input data-testid={"COL_Libelle"} value={values["COL_Libelle"] ?? ''} onChange={(event) => change("COL_Libelle", event.target.value)} />
        </label>
        <label className="field">
          <span>{"motcle"}</span>
          <input data-testid={"COL_motcle"} value={values["COL_motcle"] ?? ''} onChange={(event) => change("COL_motcle", event.target.value)} />
        </label>
        <label className="field">
          <span>{"table"}</span>
          <input data-testid={"COL_table"} value={values["COL_table"] ?? ''} onChange={(event) => change("COL_table", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Subdivision"}</span>
          <input data-testid={"COL_Subdivision"} value={values["COL_Subdivision"] ?? ''} onChange={(event) => change("COL_Subdivision", event.target.value)} />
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
        <button type="button" data-testid={"BTN_Annuler"} onClick={() => void annuler()}>
          {"Annuler"}
        </button>
        <button type="button" data-testid={"BTN_Valider"} onClick={() => void valider()}>
          {"Valider"}
        </button>
        <button type="button" data-testid={"BTN_Mots_cle"} onClick={() => void masquerLesMotsCle()}>
          {"Masquer les mots-clé >>"}
        </button>
      </div>
      {message && <p className="message">{message}</p>}
    </section>
  );
}
