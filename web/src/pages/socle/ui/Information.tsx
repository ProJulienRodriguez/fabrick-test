import { useState } from 'react';

/**
 * Écran d'origine FEN_Information (« information »), lot L0 — Socle.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function Information() {
  const [message] = useState('');

  return (
    <section className="screen" data-ecran={"FEN_Information"}>
      <h1>{"information"}</h1>
      {message && <p className="message">{message}</p>}
    </section>
  );
}
