import { useState } from 'react';
import { fermer, navigate } from '../../../shared/router';

/**
 * Écran d'origine Fen_DetailFeux (« Détail des messages »), lot L0 — Socle.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function DetailDesMessages() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [message] = useState('');
  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));

  async function btnDeVerouiller() {
    // Règle d'origine : [Gestion_FeuxTricolores/Controle_Feux/R1] si :Donne_CouleurAAfficher() = 1 ET PAS bSilencieuxSurOrange ET PAS (OuiNon("Il y a des avertissements." + RC + "Valider ?") = Oui) → le message « Il y a des avertissements. Valider ? » est affiché
    // À reprendre : dialogue info
    // À reprendre : dialogue OuiNon
    // À reprendre : appel maGestionFeux:DeVerouiller
    // À reprendre : appel remplir_TableMessage
    navigate("detail-des-messages");
  }

  async function btnVerouiller() {
    // Règle d'origine : [Gestion_FeuxTricolores/Controle_Feux/R1] si :Donne_CouleurAAfficher() = 1 ET PAS bSilencieuxSurOrange ET PAS (OuiNon("Il y a des avertissements." + RC + "Valider ?") = Oui) → le message « Il y a des avertissements. Valider ? » est affiché
    // À reprendre : dialogue info
    // À reprendre : dialogue OuiNon
    // À reprendre : appel maGestionFeux:Verouiller
    // À reprendre : appel remplir_TableMessage
    navigate("detail-des-messages");
  }

  async function fermerAction() {
    // À reprendre : appel ferme
    fermer();
  }

  async function verrouillerTous() {
    // Règle d'origine : [Gestion_FeuxTricolores/Controle_Feux/R1] si :Donne_CouleurAAfficher() = 1 ET PAS bSilencieuxSurOrange ET PAS (OuiNon("Il y a des avertissements." + RC + "Valider ?") = Oui) → le message « Il y a des avertissements. Valider ? » est affiché
    // À reprendre : dialogue info
    // À reprendre : dialogue OuiNon
    // À reprendre : appel maGestionFeux:VerouillerTous
    // À reprendre : appel remplir_TableMessage
    navigate("detail-des-messages");
  }

  async function deverrouillerTous() {
    // Règle d'origine : [Gestion_FeuxTricolores/Controle_Feux/R1] si :Donne_CouleurAAfficher() = 1 ET PAS bSilencieuxSurOrange ET PAS (OuiNon("Il y a des avertissements." + RC + "Valider ?") = Oui) → le message « Il y a des avertissements. Valider ? » est affiché
    // À reprendre : dialogue info
    // À reprendre : dialogue OuiNon
    // À reprendre : appel maGestionFeux:Debloquer_TousFeuxRouge
    // À reprendre : appel remplir_TableMessage
    navigate("detail-des-messages");
  }

  async function valider() {
    // À reprendre : appel Ferme
    fermer();
  }

  async function annuler() {
    // À reprendre : appel Ferme
    fermer();
  }

  return (
    <section className="screen" data-ecran={"Fen_DetailFeux"}>
      <h1>{"Détail des messages"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"Col_niveau"}</span>
          <input data-testid={"Col_Cle"} value={values["Col_Cle"] ?? ''} onChange={(event) => change("Col_Cle", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Col_niveau"}</span>
          <input data-testid={"Col_niveau"} value={values["Col_niveau"] ?? ''} onChange={(event) => change("Col_niveau", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"Col_deblocable"} checked={values["Col_deblocable"] === 'true'} onChange={(event) => change("Col_deblocable", String(event.target.checked))} />
          {"Col_deblocable"}
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"Col_debloquee"} checked={values["Col_debloquee"] === 'true'} onChange={(event) => change("Col_debloquee", String(event.target.checked))} />
          {"Col_debloquee"}
        </label>
        <label className="field">
          <span>{"Somme"}</span>
          <input data-testid={"Col_Message"} value={values["Col_Message"] ?? ''} onChange={(event) => change("Col_Message", event.target.value)} />
        </label>
      </form>
      <div className="actions">
        <button type="button" data-testid={"BTN_DeVerouiller"} onClick={() => void btnDeVerouiller()}>
          {"BTN_DeVerouiller"}
        </button>
        <button type="button" data-testid={"BTN_Verouiller"} onClick={() => void btnVerouiller()}>
          {"BTN_Verouiller"}
        </button>
        <button type="button" data-testid={"BTN_Fermer"} onClick={() => void fermerAction()}>
          {"Fermer"}
        </button>
        <button type="button" data-testid={"BTN_VerouillerTous"} onClick={() => void verrouillerTous()}>
          {"Verrouiller Tous"}
        </button>
        <button type="button" data-testid={"Déverouiller_tous"} onClick={() => void deverrouillerTous()}>
          {"Déverrouiller tous"}
        </button>
        <button type="button" data-testid={"BTN_Valider"} onClick={() => void valider()}>
          {"Valider"}
        </button>
        <button type="button" data-testid={"BTN_Annuler"} onClick={() => void annuler()}>
          {"Annuler"}
        </button>
      </div>
      {message && <p className="message">{message}</p>}
    </section>
  );
}
