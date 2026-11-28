import { useEffect, useState } from 'react';

/** Navigation par l'adresse (#/écran), sans dépendance : à remplacer par un routeur si besoin. */
export function navigate(route: string): void {
  window.location.hash = `#/${route}`;
}

/** Dialogues ouverts (fiches et modales d'origine), du plus ancien au plus récent. */
let ouverts: string[] = [];
const abonnes = new Set<() => void>();
const prevenir = () => abonnes.forEach((abonne) => abonne());

/** Ouvre une fiche ou une modale (par sa route de dialogue) au-dessus de la page courante. */
export function ouvrir(dialogue: string): void {
  ouverts = [...ouverts, dialogue];
  prevenir();
}

/** Ferme le dialogue du dessus ; sans dialogue, revient à la page précédente. */
export function fermer(): void {
  if (ouverts.length > 0) {
    ouverts = ouverts.slice(0, -1);
    prevenir();
  } else if (window.history.length > 1) {
    window.history.back();
  } else {
    window.location.hash = '#/';
  }
}

/** Dialogues ouverts : changer de page les ferme tous. */
export function useDialogues(): string[] {
  const [liste, setListe] = useState(ouverts);
  useEffect(() => {
    const suivre = () => setListe(ouverts);
    const page = () => {
      ouverts = [];
      prevenir();
    };
    abonnes.add(suivre);
    window.addEventListener('hashchange', page);
    return () => {
      abonnes.delete(suivre);
      window.removeEventListener('hashchange', page);
    };
  }, []);
  return liste;
}

/**
 * Route courante (#/écran). L'écoute est posée une fois : réabonnée à chaque rendu, elle pouvait être
 * retirée pendant le `hashchange` même (les dialogues, prévenus avant elle, faisaient rendre le cadre)
 * et l'écran ne suivait plus l'adresse après le premier changement.
 */
export function useRoute(fallback: string): string {
  const [route, setRoute] = useState(() => routeOf(fallback));
  useEffect(() => {
    const onChange = () => setRoute(routeOf(fallback));
    window.addEventListener('hashchange', onChange);
    onChange();
    return () => window.removeEventListener('hashchange', onChange);
  }, [fallback]);
  return route;
}

function routeOf(fallback: string): string {
  return window.location.hash.replace(/^#\/?/, '') || fallback;
}
