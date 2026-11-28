import { useState } from 'react';

/**
 * Écran d'origine FI_APropos (« FI_APropos »), lot L0 — Socle.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function Apropos() {
  const [message, setMessage] = useState('');

  async function actionBtnMailto() {
    setMessage("« *** » : à réaliser.");
  }

  async function httpsIcsCoopFr() {
    setMessage("« https://ics-coop.fr » : à réaliser.");
  }

  return (
    <section className="screen" data-ecran={"FI_APropos"}>
      <h1>{"FI_APropos"}</h1>
      <div className="actions">
        <button type="button" data-testid={"Btn_Mailto"} onClick={() => void actionBtnMailto()}>
          {"***"}
        </button>
        <button type="button" data-testid={"Btn_Internet"} onClick={() => void httpsIcsCoopFr()}>
          {"https://ics-coop.fr"}
        </button>
      </div>
      {message && <p className="message">{message}</p>}
    </section>
  );
}
