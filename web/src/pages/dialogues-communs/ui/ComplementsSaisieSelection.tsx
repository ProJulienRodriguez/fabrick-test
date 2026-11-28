import { useState } from 'react';

/**
 * Écran d'origine Fen_Complements_Saisie_Selection (« Fen_Complements_Saisie_Selection »), lot L20 — Dialogues communs.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function ComplementsSaisieSelection() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [message] = useState('');
  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));

  return (
    <section className="screen" data-ecran={"Fen_Complements_Saisie_Selection"}>
      <h1>{"Fen_Complements_Saisie_Selection"}</h1>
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
        <label className="check">
          <input type="checkbox" data-testid={"Int_Sel"} checked={values["Int_Sel"] === 'true'} onChange={(event) => change("Int_Sel", String(event.target.checked))} />
          {"Int_Sel"}
        </label>
        <label className="field">
          <span>{"Opérateur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Combo_Operateur"} value={values["Combo_Operateur"] ?? ''} onChange={(event) => change("Combo_Operateur", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
      </form>
      {message && <p className="message">{message}</p>}
    </section>
  );
}
