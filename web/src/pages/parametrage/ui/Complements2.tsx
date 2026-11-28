import { useState } from 'react';

/**
 * Écran d'origine Fen_Liste_Complements (« Compléments »), lot L4 — Paramétrage.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function Complements2() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [message] = useState('');
  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));

  return (
    <section className="screen" data-ecran={"Fen_Liste_Complements"}>
      <h1>{"Compléments"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"Col_Boleen"}</span>
          <input data-testid={"ID"} value={values["ID"] ?? ''} onChange={(event) => change("ID", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"Col_Boleen"} checked={values["Col_Boleen"] === 'true'} onChange={(event) => change("Col_Boleen", String(event.target.checked))} />
          {"Col_Boleen"}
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
