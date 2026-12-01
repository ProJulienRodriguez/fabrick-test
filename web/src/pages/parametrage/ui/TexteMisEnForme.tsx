import { useEffect, useRef, type CSSProperties } from 'react';

/*
 * Zone de texte enrichi minimale du lot (en attendant le composant du socle demandé au lead front) :
 * équivalent web du champ de saisie RTF de la barre d'outils d'origine (Saisie_Aide) : la mise en forme
 * s'applique à la sélection (RTFSélection) par les commandes d'édition du navigateur.
 */

/** Réglages lus sous le curseur (ModifierMiseEnForme). */
export interface EtatMiseEnForme {
  gras: boolean;
  italique: boolean;
  souligne: boolean;
  alignement: Alignement;
  police: string;
  taille: string;
}

export type Alignement = 'gauche' | 'centre' | 'droite' | 'justifie';

/** Valeurs d'initialisation d'origine : Arial, taille 10, aligné à gauche (BtnGauche..Enfoncé = vrai). */
export const ETAT_INITIAL: EtatMiseEnForme = { gras: false, italique: false, souligne: false, alignement: 'gauche', police: 'Arial', taille: '10' };

/**
 * Tailles proposées, en points, et leur rang dans les commandes d'édition du navigateur (1 à 7). Déduction :
 * la liste d'origine n'est pas dans les documents ; le navigateur ne connaît que ces sept tailles.
 */
export const TAILLES: ReadonlyArray<{ points: string; rang: string }> = [
  { points: '8', rang: '1' },
  { points: '10', rang: '2' },
  { points: '12', rang: '3' },
  { points: '14', rang: '4' },
  { points: '18', rang: '5' },
  { points: '24', rang: '6' },
  { points: '36', rang: '7' },
];

const COMMANDES_ALIGNEMENT: Readonly<Record<Alignement, string>> = {
  gauche: 'justifyLeft',
  centre: 'justifyCenter',
  droite: 'justifyRight',
  justifie: 'justifyFull',
};

const BALISES_PERMISES = new Set(['B', 'STRONG', 'I', 'EM', 'U', 'FONT', 'SPAN', 'DIV', 'P', 'BR']);
const ATTRIBUTS_PERMIS = new Set(['face', 'size', 'style', 'align']);

/** Texte relu de la base : seules les balises de mise en forme sont gardées (aucun script, aucun lien). */
function nettoyer(html: string): string {
  const document_ = new DOMParser().parseFromString(`<div>${html}</div>`, 'text/html');
  const racine = document_.body.firstElementChild;
  if (!racine) return '';
  const parcourir = (noeud: Element) => {
    for (const enfant of [...noeud.children]) {
      if (BALISES_PERMISES.has(enfant.tagName)) {
        for (const attribut of [...enfant.attributes]) if (!ATTRIBUTS_PERMIS.has(attribut.name)) enfant.removeAttribute(attribut.name);
        parcourir(enfant);
      } else {
        enfant.replaceWith(document_.createTextNode(enfant.textContent ?? ''));
      }
    }
  };
  parcourir(racine);
  return racine.innerHTML;
}

function zone(id: string): HTMLElement | null {
  return document.getElementById(id);
}

/** La sélection courante est dans la zone de texte. */
export function selectionDans(id: string): boolean {
  const selection = window.getSelection();
  const element = zone(id);
  return Boolean(element && selection && selection.rangeCount > 0 && element.contains(selection.anchorNode));
}

/** Applique une commande d'édition à la sélection de la zone ; renvoie le texte obtenu. */
export function appliquer(id: string, commande: string, valeur?: string): string {
  const element = zone(id);
  if (!element) return '';
  if (!selectionDans(id)) element.focus();
  document.execCommand('styleWithCSS', false, 'false');
  document.execCommand(commande, false, valeur);
  return element.innerHTML;
}

export function aligner(id: string, alignement: Alignement): string {
  return appliquer(id, COMMANDES_ALIGNEMENT[alignement], undefined);
}

/** Insère un texte à la place de la sélection (Coller). */
export function inserer(id: string, texte: string): string {
  return appliquer(id, 'insertText', texte);
}

function alignementCourant(): Alignement {
  if (document.queryCommandState('justifyCenter')) return 'centre';
  if (document.queryCommandState('justifyRight')) return 'droite';
  if (document.queryCommandState('justifyFull')) return 'justifie';
  return 'gauche';
}

/** ModifierMiseEnForme : réglages de la sélection (police, taille, gras, italique, souligné, alignement). */
export function lireMiseEnForme(): EtatMiseEnForme {
  const police = document.queryCommandValue('fontName').replaceAll('"', '');
  const rang = document.queryCommandValue('fontSize');
  return {
    gras: document.queryCommandState('bold'),
    italique: document.queryCommandState('italic'),
    souligne: document.queryCommandState('underline'),
    alignement: alignementCourant(),
    police: police || ETAT_INITIAL.police,
    taille: TAILLES.find((t) => t.rang === rang)?.points ?? ETAT_INITIAL.taille,
  };
}

interface Props {
  id: string;
  /** Identifiant du libellé (on trouve la zone par son libellé). */
  libelle: string;
  /** Texte à l'ouverture du champ : la zone repart de lui quand `cle` change. */
  valeurInitiale: string;
  cle: string;
  desactive: boolean;
  testid?: string;
  onSaisie: (html: string) => void;
  onSortie: () => void;
  /** Le curseur a bougé dans la zone (timer d'origine de ModifierMiseEnForme). */
  onCurseur: () => void;
}

/**
 * Aspect d'une zone de saisie sur plusieurs lignes (celui de `textarea` dans le kit, maquette fen_complements),
 * par les jetons du design system : la zone se voit comme un champ modifiable.
 */
const ASPECT_ZONE: CSSProperties = {
  minHeight: '90px',
  padding: '6px 10px',
  border: '1px solid var(--bord)',
  background: 'var(--blanc)',
  color: 'var(--encre)',
  fontSize: '15px',
  lineHeight: 1.4,
  overflowY: 'auto',
  cursor: 'text',
};

/** Aspect d'un champ désactivé du kit (aucun champ complémentaire choisi). */
const ASPECT_DESACTIVE: CSSProperties = { background: 'var(--mur)', color: 'var(--muet)', cursor: 'not-allowed' };

/** Zone de texte enrichi (`role="textbox"`, plusieurs lignes), vérifiée par le correcteur du navigateur. */
export function TexteMisEnForme({ id, libelle, valeurInitiale, cle, desactive, onSaisie, onSortie, onCurseur }: Readonly<Props>) {
  const element = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (element.current) element.current.innerHTML = nettoyer(valeurInitiale);
  }, [cle]);

  useEffect(() => {
    const suivre = () => {
      if (selectionDans(id)) onCurseur();
    };
    document.addEventListener('selectionchange', suivre);
    return () => document.removeEventListener('selectionchange', suivre);
  }, [id, onCurseur]);

  return (
    <div
      ref={element}
      id={id}
      style={desactive ? { ...ASPECT_ZONE, ...ASPECT_DESACTIVE } : ASPECT_ZONE}
      role="textbox"
      aria-multiline="true"
      aria-labelledby={libelle}
      aria-disabled={desactive || undefined}
      contentEditable={!desactive}
      suppressContentEditableWarning
      tabIndex={desactive ? -1 : 0}
      lang="fr"
      spellCheck
      onInput={(event) => onSaisie(event.currentTarget.innerHTML)}
      onBlur={onSortie}
    />
  );
}
