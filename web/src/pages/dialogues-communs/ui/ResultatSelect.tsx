import { useState } from 'react';

/**
 * Écran d'origine Fen_ResultatSelect (« Fen_ResulteSelect »), lot L20 — Dialogues communs.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function ResultatSelect() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [message] = useState('');
  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));

  return (
    <section className="screen" data-ecran={"Fen_ResultatSelect"}>
      <h1>{"Fen_ResulteSelect"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"Colonne_entier"}</span>
          <input data-testid={"Colonne_texteMultiple"} value={values["Colonne_texteMultiple"] ?? ''} onChange={(event) => change("Colonne_texteMultiple", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Colonne_entier"}</span>
          <input data-testid={"Colonne_entier"} value={values["Colonne_entier"] ?? ''} onChange={(event) => change("Colonne_entier", event.target.value)} />
        </label>
        <label className="field">
          <span>{"AAAAMMJJHHmmSSCCC"}</span>
          <input data-testid={"Colonne_date"} value={values["Colonne_date"] ?? ''} onChange={(event) => change("Colonne_date", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Somme"}</span>
          <input data-testid={"Colonne_Texte"} value={values["Colonne_Texte"] ?? ''} onChange={(event) => change("Colonne_Texte", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Somme"}</span>
          <input data-testid={"Colonne1"} value={values["Colonne1"] ?? ''} onChange={(event) => change("Colonne1", event.target.value)} />
        </label>
      </form>
      {message && <p className="message">{message}</p>}
    </section>
  );
}
