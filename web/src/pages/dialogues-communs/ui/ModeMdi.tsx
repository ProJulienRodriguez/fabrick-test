import { useState } from 'react';
import { fermer } from '../../../shared/router';

/**
 * Écran d'origine PopupFenModeMDI (« PopupFenModeMDI »), lot L20 — Dialogues communs.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function ModeMdi() {
  const [message] = useState('');

  async function mosaiqueHorizontale() {
    // À reprendre : appel MDI_MosaiqueHorizontale
    // À reprendre : appel ferme
    fermer();
  }

  async function mosaiqueVerticale() {
    // À reprendre : appel MDI_MosaiqueVerticale
    // À reprendre : appel Ferme
    fermer();
  }

  async function reorganiserLesIcones() {
    // À reprendre : appel MDI_ReorganiseIcones
    // À reprendre : appel Ferme
    fermer();
  }

  async function iconiseTout() {
    // À reprendre : appel MDI_IconiseTout
    // À reprendre : appel Ferme
    fermer();
  }

  async function restaureTout() {
    // À reprendre : appel MDI_RestaureTout
    // À reprendre : appel Ferme
    fermer();
  }

  async function fermerTout() {
    // À reprendre : appel MDI_FermeTout
    // À reprendre : appel Ferme
    fermer();
  }

  async function button() {
    // À reprendre : appel ferme
    fermer();
  }

  return (
    <section className="screen" data-ecran={"PopupFenModeMDI"}>
      <h1>{"PopupFenModeMDI"}</h1>
      <div className="actions">
        <button type="button" data-testid={"BtnMosaiqueHorizontale"} onClick={() => void mosaiqueHorizontale()}>
          {"Mosaïque horizontale"}
        </button>
        <button type="button" data-testid={"BtnMosaiqueVerticale"} onClick={() => void mosaiqueVerticale()}>
          {"Mosaïque verticale"}
        </button>
        <button type="button" data-testid={"BtnReorganiserICone"} onClick={() => void reorganiserLesIcones()}>
          {"Réorganiser les icônes"}
        </button>
        <button type="button" data-testid={"BtnIconiseTout"} onClick={() => void iconiseTout()}>
          {"Icônise tout"}
        </button>
        <button type="button" data-testid={"BtnRestaureTout"} onClick={() => void restaureTout()}>
          {"Restaure tout"}
        </button>
        <button type="button" data-testid={"BtnFermeTout"} onClick={() => void fermerTout()}>
          {"Fermer tout"}
        </button>
        <button type="button" data-testid={"Bouton1"} onClick={() => void button()}>
          {"Button"}
        </button>
      </div>
      {message && <p className="message">{message}</p>}
    </section>
  );
}
