import { createContext, useContext, useEffect, useState } from 'react';

/** Navigation par l'adresse (#/écran), sans dépendance : à remplacer par un routeur si besoin. */
export function navigate(route: string): void {
  window.location.hash = `#/${route}`;
}

/** Dialogue ouvert : sa route, les valeurs reçues de l'appelant et ce qu'il fait du résultat. */
export interface DialogueOuvert {
  route: string;
  valeurs?: Readonly<Record<string, unknown>>;
  auRetour?: (resultat: unknown) => void;
}

/** Dialogues ouverts (fiches et modales d'origine), du plus ancien au plus récent. */
let ouverts: DialogueOuvert[] = [];
const abonnes = new Set<() => void>();
const prevenir = () => abonnes.forEach((abonne) => abonne());

/**
 * Ouvre une fiche ou une modale (par sa route de dialogue) au-dessus de la page courante. `valeurs` :
 * paramètres d'ouverture de la fenêtre d'origine, lus par `useValeursDialogue` ; `auRetour` reçoit
 * ce que le dialogue renvoie à sa fermeture (`fermer(resultat)`, valeur de retour de `Ferme`).
 */
export function ouvrir(dialogue: string, valeurs?: Readonly<Record<string, unknown>>, auRetour?: (resultat: unknown) => void): void {
  ouverts = [...ouverts, { route: dialogue, valeurs, auRetour }];
  prevenir();
}

/** Ferme le dialogue du dessus en rendant `resultat` à son appelant ; sans dialogue, revient à la page précédente. */
export function fermer(resultat?: unknown): void {
  if (ouverts.length > 0) {
    const dessus = ouverts[ouverts.length - 1];
    ouverts = ouverts.slice(0, -1);
    prevenir();
    dessus.auRetour?.(resultat);
  } else if (window.history.length > 1) {
    window.history.back();
  } else {
    window.location.hash = '#/';
  }
}

/** Dialogues ouverts : changer de page les ferme tous. */
export function useDialogues(): DialogueOuvert[] {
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

/** Valeurs d'ouverture du dialogue affiché, posées par le cadre (`app/`) autour de chaque dialogue. */
export const DialogueCourant = createContext<Readonly<Record<string, unknown>> | undefined>(undefined);

/** Valeurs transmises par l'appelant à `ouvrir` ; vide pour une page ou un dialogue ouvert sans valeurs. */
export function useValeursDialogue(): Readonly<Record<string, unknown>> {
  return useContext(DialogueCourant) ?? {};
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
