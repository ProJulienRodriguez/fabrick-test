import { useState } from 'react';
import { navigate } from '../../../shared/router';

/**
 * Écran d'origine Fen_Complements_Saisie (« Fen_Complements_Saisie »), lot L20 — Dialogues communs.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function ComplementsSaisie() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [message] = useState('');
  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));

  async function complements() {
    // À reprendre : appel MonComplements_Saisie:Affiche_Ecran_Parametrage
    // À reprendre : appel MonComplements_Saisie:Remplie_Table_Complements
    navigate("complements");
  }

  return (
    <section className="screen" data-ecran={"Fen_Complements_Saisie"}>
      <h1>{"Fen_Complements_Saisie"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"Combo_valChoix"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Combo_valChoix"} value={values["Combo_valChoix"] ?? ''} onChange={(event) => change("Combo_valChoix", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"SAI_Valdate"}</span>
          <input data-testid={"SAI_Valdate"} value={values["SAI_Valdate"] ?? ''} onChange={(event) => change("SAI_Valdate", event.target.value)} />
        </label>
        <label className="field">
          <span>{"SAI_numerique"}</span>
          <input data-testid={"SAI_numerique"} value={values["SAI_numerique"] ?? ''} onChange={(event) => change("SAI_numerique", event.target.value)} />
        </label>
        <label className="field">
          <span>{"SAI_texte"}</span>
          <input data-testid={"SAI_texte"} value={values["SAI_texte"] ?? ''} onChange={(event) => change("SAI_texte", event.target.value)} />
        </label>
      </form>
      <div className="actions">
        <button type="button" data-testid={"BTN_Complements"} onClick={() => void complements()}>
          {"Compléments :"}
        </button>
      </div>
      {message && <p className="message">{message}</p>}
    </section>
  );
}
