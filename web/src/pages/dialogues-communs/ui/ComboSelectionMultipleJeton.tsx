import { useState } from 'react';
import { fermer } from '../../../shared/router';

/**
 * Écran d'origine FEN_Popup_Combo_Selection_Multiple_jeton (« Popup Combo Selection Multiple jeton »), lot L20 — Dialogues communs.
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
    <section className="screen" data-ecran={"FEN_Popup_Combo_Selection_Multiple_jeton"}>
      <h1>{"Popup Combo Selection Multiple jeton"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="check">
          <input type="checkbox" data-testid={"INT_TousAucun"} checked={values["INT_TousAucun"] === 'true'} onChange={(event) => change("INT_TousAucun", String(event.target.checked))} />
          {"INT_TousAucun"}
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"INT_Sélection"} checked={values["INT_Sélection"] === 'true'} onChange={(event) => change("INT_Sélection", String(event.target.checked))} />
          {"INT_Sélection"}
        </label>
      </form>
      <div className="actions">
        <button type="button" data-testid={"BTN_Tous"} onClick={() => void tous()}>
          {"Tous"}
        </button>
        <button type="button" data-testid={"BTN_Aucun"} onClick={() => void aucun()}>
          {"Aucun"}
        </button>
        <button type="button" data-testid={"Valider"} onClick={() => void ok()}>
          {"OK"}
        </button>
        <button type="button" data-testid={"Annuler"} onClick={() => void annuler()}>
          {"Annuler"}
        </button>
      </div>
      {message && <p className="message">{message}</p>}
    </section>
  );
}
