import { useState } from 'react';
import { fermer } from '../../../shared/router';

/**
 * Écran d'origine Composant_Selection.Fen_Calendrier (« Sélection d'une date »), lot L20 — Dialogues communs.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function SelectionDUneDate3() {
  const [message] = useState('');

  async function imgJour() {
    // À reprendre : appel CreerCalendrier
    // À reprendre : appel Ferme
    fermer();
  }

  async function annuler() {
    // À reprendre : appel ferme
    fermer();
  }

  async function ok() {
    // À reprendre : appel ferme
    fermer();
  }

  return (
    <section className="screen" data-ecran={"Composant_Selection.Fen_Calendrier"}>
      <h1>{"Sélection d'une date"}</h1>
      <div className="actions">
        <button type="button" data-testid={"ImgJour"} onClick={() => void imgJour()}>
          {"ImgJour"}
        </button>
        <button type="button" data-testid={"Quitter"} onClick={() => void annuler()}>
          {"Annuler"}
        </button>
        <button type="button" data-testid={"BTN_OK"} onClick={() => void ok()}>
          {"OK"}
        </button>
      </div>
      {message && <p className="message">{message}</p>}
    </section>
  );
}
