import { useState } from 'react';
import { fermer } from '../../../shared/router';

/**
 * Écran d'origine Sélection d'une date (« Sélection d'une date »), lot L20 — Dialogues communs.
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
    <section className="screen" data-page={"selection-d-une-date-3"}>
      <h1>{"Sélection d'une date"}</h1>
      <div className="actions">
        <button type="button" onClick={() => void imgJour()}>
          {"ImgJour"}
        </button>
        <button type="button" onClick={() => void annuler()}>
          {"Annuler"}
        </button>
        <button type="button" onClick={() => void ok()}>
          {"OK"}
        </button>
      </div>
      {message && <p className="message">{message}</p>}
    </section>
  );
}
