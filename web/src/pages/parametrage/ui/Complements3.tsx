import { useState } from 'react';

/**
 * Écran d'origine Fen_Liste_Complements_Libre (« Compléments »), lot L4 — Paramétrage.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function Complements3() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');
  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));

  async function modifier() {
    // Règle d'origine : [Fen_Liste_Complements_Libre/Modifier/R1] si sEnregistrement_Selectionnes <> "" ET PAS (FenEtat(sFenetreModif) = Inexistant) ET Dialogue("Une fiche relative a cette liste est déjà ouverte.") = 2 → le message « Une fiche relative a cette liste est déjà ouverte. » est affiché
    // À reprendre : dialogue Dialogue
    // À reprendre : appel modifier
    setMessage("« Modifier » : à réaliser.");
  }

  return (
    <section className="screen" data-ecran={"Fen_Liste_Complements_Libre"}>
      <h1>{"Compléments"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"ID"}</span>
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
      <div className="actions">
        <button type="button" data-testid={"Btn_Modifier"} onClick={() => void modifier()}>
          {"Modifier"}
        </button>
      </div>
      {message && <p className="message">{message}</p>}
    </section>
  );
}
