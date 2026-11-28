import { useState } from 'react';
import { fermer } from '../../../shared/router';

/**
 * Écran d'origine FENACHAT_Liste_Fournisseurs (« Liste des fournisseurs »), lot L20 — Dialogues communs.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function ListeDesFournisseurs2() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [message] = useState('');
  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));

  async function annulerEchap() {
    // À reprendre : appel Ferme
    fermer();
  }

  async function okEntree() {
    // À reprendre : appel Ferme
    fermer();
  }

  return (
    <section className="screen" data-ecran={"FENACHAT_Liste_Fournisseurs"}>
      <h1>{"Liste des fournisseurs"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"Raison sociale"}</span>
          <input data-testid={"RAISONSOCIALE"} value={values["RAISONSOCIALE"] ?? ''} onChange={(event) => change("RAISONSOCIALE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Mot directeur"}</span>
          <input data-testid={"MOTDIRECTEUR"} value={values["MOTDIRECTEUR"] ?? ''} onChange={(event) => change("MOTDIRECTEUR", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Adresse"}</span>
          <input data-testid={"ADRESSE"} value={values["ADRESSE"] ?? ''} onChange={(event) => change("ADRESSE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"CP"}</span>
          <input data-testid={"CP"} value={values["CP"] ?? ''} onChange={(event) => change("CP", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Ville"}</span>
          <input data-testid={"VILLE"} value={values["VILLE"] ?? ''} onChange={(event) => change("VILLE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"SIREN"}</span>
          <input data-testid={"SIREN"} value={values["SIREN"] ?? ''} onChange={(event) => change("SIREN", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Adresse électronique facturation"}</span>
          <input data-testid={"ADELECFACT"} value={values["ADELECFACT"] ?? ''} onChange={(event) => change("ADELECFACT", event.target.value)} />
        </label>
      </form>
      <div className="actions">
        <button type="button" data-testid={"FERMER"} onClick={() => void annulerEchap()}>
          {"Annuler (Echap)"}
        </button>
        <button type="button" data-testid={"VALIDE"} onClick={() => void okEntree()}>
          {"OK (Entrée)"}
        </button>
      </div>
      {message && <p className="message">{message}</p>}
    </section>
  );
}
