import type { MouseEvent } from 'react';

/**
 * Lien d'évitement « Aller au contenu » (RGAA 12.7, `.app__skip`, visible au focus) : donne le focus à
 * `main#contenu`, sans changer l'adresse (le routeur lit l'ancre `#/écran`).
 */
export default function LienEvitement() {
  function allerAuContenu(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    const principal = document.getElementById('contenu') ?? document.querySelector('main');
    if (!principal) return;
    if (!principal.hasAttribute('tabindex')) principal.setAttribute('tabindex', '-1');
    principal.focus();
  }

  return (
    <a href="#contenu" className="app__skip" onClick={allerAuContenu}>
      Aller au contenu
    </a>
  );
}
