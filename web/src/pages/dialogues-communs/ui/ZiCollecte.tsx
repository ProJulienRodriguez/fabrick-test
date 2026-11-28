import { useState } from 'react';

/**
 * Écran d'origine ZI_COLLECTE (« ZI_COLLECTE »), lot L20 — Dialogues communs.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function ZiCollecte() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');
  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));

  async function supp() {
    // À reprendre : suppression BASE_PAIEMENT_COLLECTE (ligne ou valeurs à déterminer)
    // À reprendre : dialogue ouinon
    // À reprendre : dialogue Info
    // À reprendre : dialogue Erreur
    // À reprendre : appel ZErreurBlocage
    // À reprendre : appel hsupprime
    setMessage("« Supp » : à réaliser.");
  }

  return (
    <section className="screen" data-ecran={"ZI_COLLECTE"}>
      <h1>{"ZI_COLLECTE"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"Identifiant de DECLARATION_RECOLTE"}</span>
          <input data-testid={"IDBASE_PAIEMENT_COLLECTE"} value={values["IDBASE_PAIEMENT_COLLECTE"] ?? ''} onChange={(event) => change("IDBASE_PAIEMENT_COLLECTE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Campagne"}</span>
          <input data-testid={"CAMPAGNE"} value={values["CAMPAGNE"] ?? ''} onChange={(event) => change("CAMPAGNE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Apporteur"}</span>
          <input data-testid={"IDAPPORTEURS_COLLECTE"} value={values["IDAPPORTEURS_COLLECTE"] ?? ''} onChange={(event) => change("IDAPPORTEURS_COLLECTE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool"}</span>
          <input data-testid={"ALCOOL"} value={values["ALCOOL"] ?? ''} onChange={(event) => change("ALCOOL", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Tarif"}</span>
          <input data-testid={"TARIF"} value={values["TARIF"] ?? ''} onChange={(event) => change("TARIF", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant"}</span>
          <input data-testid={"MONTANT"} value={values["MONTANT"] ?? ''} onChange={(event) => change("MONTANT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Raison sociale"}</span>
          <input data-testid={"RS"} value={values["RS"] ?? ''} onChange={(event) => change("RS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Code"}</span>
          <input data-testid={"CODEAPPORTEUR"} value={values["CODEAPPORTEUR"] ?? ''} onChange={(event) => change("CODEAPPORTEUR", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Facture"}</span>
          <input data-testid={"FACTURE"} value={values["FACTURE"] ?? ''} onChange={(event) => change("FACTURE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Campagne :"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Cmb_Campagne"} value={values["Cmb_Campagne"] ?? ''} onChange={(event) => change("Cmb_Campagne", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
      </form>
      <div className="actions">
        <button type="button" data-testid={"Supp_COLLECTE"} onClick={() => void supp()}>
          {"Supp"}
        </button>
      </div>
      {message && <p className="message">{message}</p>}
    </section>
  );
}
