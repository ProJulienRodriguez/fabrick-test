import { useState } from 'react';
import { navigate } from '../../../shared/router';

/**
 * Écran d'origine FEN_ListeJournalDeBord (« Journal de bord »), lot L4 — Paramétrage.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function JournalDeBord() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [message] = useState('');
  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));

  async function saisirUneLigneDansLeJournalDeBord() {
    // À reprendre : appel Ajouter_Ligne
    navigate("ligne-de-journal-de-bord");
  }

  return (
    <section className="screen" data-ecran={"FEN_ListeJournalDeBord"}>
      <h1>{"Journal de bord"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"N°"}</span>
          <input data-testid={"NumAction"} value={values["NumAction"] ?? ''} onChange={(event) => change("NumAction", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Date Heure"}</span>
          <input data-testid={"DateHeureLocale"} value={values["DateHeureLocale"] ?? ''} onChange={(event) => change("DateHeureLocale", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Date Serveur"}</span>
          <input data-testid={"DateHeureServeur"} value={values["DateHeureServeur"] ?? ''} onChange={(event) => change("DateHeureServeur", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Action"}</span>
          <input data-testid={"Libelle_Action"} value={values["Libelle_Action"] ?? ''} onChange={(event) => change("Libelle_Action", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Divers1"}</span>
          <input data-testid={"Etape"} value={values["Etape"] ?? ''} onChange={(event) => change("Etape", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Divers 1"}</span>
          <input data-testid={"Divers1"} value={values["Divers1"] ?? ''} onChange={(event) => change("Divers1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"CheminAssocie"}</span>
          <input data-testid={"Divers2"} value={values["Divers2"] ?? ''} onChange={(event) => change("Divers2", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Chemin associé"}</span>
          <input data-testid={"CheminAssocie"} value={values["CheminAssocie"] ?? ''} onChange={(event) => change("CheminAssocie", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Utilisateur"}</span>
          <input data-testid={"Commentaire"} value={values["Commentaire"] ?? ''} onChange={(event) => change("Commentaire", event.target.value)} />
        </label>
        <label className="field">
          <span>{"NomMachine"}</span>
          <input data-testid={"Utilisateur"} value={values["Utilisateur"] ?? ''} onChange={(event) => change("Utilisateur", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Nommachine"}</span>
          <input data-testid={"NomMachine"} value={values["NomMachine"] ?? ''} onChange={(event) => change("NomMachine", event.target.value)} />
        </label>
        <label className="field">
          <span>{"N° Version"}</span>
          <input data-testid={"Version"} value={values["Version"] ?? ''} onChange={(event) => change("Version", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Somme"}</span>
          <input data-testid={"Colonne1"} value={values["Colonne1"] ?? ''} onChange={(event) => change("Colonne1", event.target.value)} />
        </label>
      </form>
      <div className="actions">
        <button type="button" data-testid={"BTN_ajouterLigne"} onClick={() => void saisirUneLigneDansLeJournalDeBord()}>
          {"Saisir une ligne dans le journal de bord"}
        </button>
      </div>
      {message && <p className="message">{message}</p>}
    </section>
  );
}
