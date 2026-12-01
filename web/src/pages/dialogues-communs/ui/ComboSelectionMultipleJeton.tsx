import { useState } from 'react';
import { fermer } from '../../../shared/router';

/**
 * Écran d'origine Popup Combo Selection Multiple jeton (« Popup Combo Selection Multiple jeton »), lot L20 — Dialogues communs.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function ComboSelectionMultipleJeton() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');
  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));

  async function tous() {
    setMessage("« Tous » : à réaliser.");
  }

  async function aucun() {
    setMessage("« Aucun » : à réaliser.");
  }

  async function ok() {
    // À reprendre : appel ferme
    fermer();
  }

  async function annuler() {
    // À reprendre : appel ferme
    fermer();
  }

  return (
    <section className="screen" data-page={"combo-selection-multiple-jeton"}>
      <h1>{"Popup Combo Selection Multiple jeton"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="check">
          <input type="checkbox" checked={values["INT_TousAucun"] === 'true'} onChange={(event) => change("INT_TousAucun", String(event.target.checked))} />
          {"Tout cocher ou tout décocher"}
        </label>
        <label className="check">
          <input type="checkbox" checked={values["INT_Sélection"] === 'true'} onChange={(event) => change("INT_Sélection", String(event.target.checked))} />
          {"Segonzac"}
        </label>
      </form>
      <div className="actions">
        <button type="button" onClick={() => void tous()}>
          {"Tous"}
        </button>
        <button type="button" onClick={() => void aucun()}>
          {"Aucun"}
        </button>
        <button type="button" onClick={() => void ok()}>
          {"OK"}
        </button>
        <button type="button" onClick={() => void annuler()}>
          {"Annuler"}
        </button>
      </div>
      {message && <p className="message">{message}</p>}
    </section>
  );
}
