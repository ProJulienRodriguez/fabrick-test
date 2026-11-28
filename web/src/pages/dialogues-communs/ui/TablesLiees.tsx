import { useState } from 'react';
import { fermer } from '../../../shared/router';

/**
 * Écran d'origine Fen_Selection_Tables_Lies (« Tables liées »), lot L20 — Dialogues communs.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function TablesLiees() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [message] = useState('');
  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));

  async function valider() {
    // À reprendre : appel ferme
    fermer();
  }

  async function annuler() {
    // À reprendre : appel ferme
    fermer();
  }

  return (
    <section className="screen" data-ecran={"Fen_Selection_Tables_Lies"}>
      <h1>{"Tables liées"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"ID_Primaire"}</span>
          <input data-testid={"ID_Primaire"} value={values["ID_Primaire"] ?? ''} onChange={(event) => change("ID_Primaire", event.target.value)} />
        </label>
        <label className="field">
          <span>{"LibelleBis"}</span>
          <input data-testid={"Libelle"} value={values["Libelle"] ?? ''} onChange={(event) => change("Libelle", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Somme"}</span>
          <input data-testid={"LibelleBis"} value={values["LibelleBis"] ?? ''} onChange={(event) => change("LibelleBis", event.target.value)} />
        </label>
        <label className="field">
          <span>{"ID_Jointure"}</span>
          <input data-testid={"ID_Jointure"} value={values["ID_Jointure"] ?? ''} onChange={(event) => change("ID_Jointure", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Libelle"}</span>
          <input data-testid={"ID"} value={values["ID"] ?? ''} onChange={(event) => change("ID", event.target.value)} />
        </label>
        <label className="field">
          <span>{"LibelleBis"}</span>
          <input data-testid={"Libelle"} value={values["Libelle"] ?? ''} onChange={(event) => change("Libelle", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Somme"}</span>
          <input data-testid={"LibelleBis"} value={values["LibelleBis"] ?? ''} onChange={(event) => change("LibelleBis", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Copier depuis :"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Sel_Plan1"} value={values["Sel_Plan1"] ?? ''} onChange={(event) => change("Sel_Plan1", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Acompte"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Sel_AcomptePlan2"} value={values["Sel_AcomptePlan2"] ?? ''} onChange={(event) => change("Sel_AcomptePlan2", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Solde"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Sel_SoldePlan2"} value={values["Sel_SoldePlan2"] ?? ''} onChange={(event) => change("Sel_SoldePlan2", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Somme"}</span>
          <input data-testid={"Colonne1"} value={values["Colonne1"] ?? ''} onChange={(event) => change("Colonne1", event.target.value)} />
        </label>
      </form>
      <div className="actions">
        <button type="button" data-testid={"BTN_Valider"} onClick={() => void valider()}>
          {"Valider"}
        </button>
        <button type="button" data-testid={"BTN_Annuler"} onClick={() => void annuler()}>
          {"Annuler"}
        </button>
      </div>
      {message && <p className="message">{message}</p>}
    </section>
  );
}
