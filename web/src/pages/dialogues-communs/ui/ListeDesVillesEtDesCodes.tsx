import { useState } from 'react';
import { fermer } from '../../../shared/router';

/**
 * Écran d'origine FenCedex (« Liste des villes et des codes postaux »), lot L20 — Dialogues communs.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function ListeDesVillesEtDesCodes() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [message] = useState('');
  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));

  async function fermerAction() {
    // À reprendre : appel ferme
    fermer();
  }

  async function ok() {
    // À reprendre : appel ferme
    fermer();
  }

  return (
    <section className="screen" data-ecran={"FenCedex"}>
      <h1>{"Liste des villes et des codes postaux"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"CP"}</span>
          <input data-testid={"CodePostal"} value={values["CodePostal"] ?? ''} onChange={(event) => change("CodePostal", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Ville"}</span>
          <input data-testid={"Ville"} value={values["Ville"] ?? ''} onChange={(event) => change("Ville", event.target.value)} />
        </label>
      </form>
      <div className="actions">
        <button type="button" data-testid={"BtnFermer"} onClick={() => void fermerAction()}>
          {"Fermer"}
        </button>
        <button type="button" data-testid={"BtnValider"} onClick={() => void ok()}>
          {"OK"}
        </button>
      </div>
      {message && <p className="message">{message}</p>}
    </section>
  );
}
