import type { MouseEvent } from 'react';

/**
 * Lien d'évitement « Aller au contenu » (RGAA 12.7) : donne le focus à l'élément `main`, sans
 * changer l'adresse (le routeur lit l'ancre `#/écran`).
 */
export default function LienEvitement() {
  function allerAuContenu(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    const principal = document.querySelector('main');
    if (!principal) return;
    if (!principal.hasAttribute('tabindex')) principal.setAttribute('tabindex', '-1');
    principal.focus();
  }

  return (
    <a href="#contenu" className="btn btn--ghost btn--small" onClick={allerAuContenu}>
      Aller au contenu
    </a>
  );
}
