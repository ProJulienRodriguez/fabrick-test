import { useState } from 'react';

/**
 * Écran d'origine FENACHAT_Popup_CDV_Bannette (« Cycle De Vie Bannette »), lot L20 — Dialogues communs.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function CycleDeVieBannette() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [message] = useState('');
  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));

  return (
    <section className="screen" data-ecran={"FENACHAT_Popup_CDV_Bannette"}>
      <h1>{"Cycle De Vie Bannette"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"Date/heure"}</span>
          <input data-testid={"DATE_HEURE"} value={values["DATE_HEURE"] ?? ''} onChange={(event) => change("DATE_HEURE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Nom Bannette"}</span>
          <input data-testid={"NOM"} value={values["NOM"] ?? ''} onChange={(event) => change("NOM", event.target.value)} />
        </label>
      </form>
      {message && <p className="message">{message}</p>}
    </section>
  );
}
