import { useState } from 'react';

/**
 * Écran d'origine Complements saisie selection (« Complements saisie selection »), lot L20 — Dialogues communs.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function ComplementsSaisieSelection() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [message] = useState('');
  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));

  return (
    <section className="screen" data-page={"complements-saisie-selection"}>
      <h1>{"complements-saisie-selection"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"Combo_valChoix"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select value={values["Combo_valChoix"] ?? ''} onChange={(event) => change("Combo_valChoix", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"SAI_Valdate"}</span>
          <input value={values["SAI_Valdate"] ?? ''} onChange={(event) => change("SAI_Valdate", event.target.value)} />
        </label>
        <label className="field">
          <span>{"SAI_numerique"}</span>
          <input value={values["SAI_numerique"] ?? ''} onChange={(event) => change("SAI_numerique", event.target.value)} />
        </label>
        <label className="field">
          <span>{"SAI_texte"}</span>
          <input value={values["SAI_texte"] ?? ''} onChange={(event) => change("SAI_texte", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" checked={values["Int_Sel"] === 'true'} onChange={(event) => change("Int_Sel", String(event.target.checked))} />
          {"Int_Sel"}
        </label>
        <label className="field">
          <span>{"Opérateur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select value={values["Combo_Operateur"] ?? ''} onChange={(event) => change("Combo_Operateur", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
      </form>
      {message && <p className="message">{message}</p>}
    </section>
  );
}
