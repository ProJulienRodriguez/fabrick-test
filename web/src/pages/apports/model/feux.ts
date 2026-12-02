/*
 * Feux des contrôles de la page « Appliquer la bonification de degré » (objet de gestion des feux tricolores de
 * l'origine) : messages produits par les règles métier de la page, tenus en mémoire et transmis au dialogue
 * « Détail des messages », qui les rend modifiés à sa fermeture. Rien n'est enregistré.
 *
 * Source : copie minimale de `pages/socle/model/feux.ts` (lot L0), comme `pages/stocks-et-cuverie/model/feux.ts`
 * (L16), qu'une page d'un autre slice ne peut pas importer (Feature-Sliced Design). Doublon déjà signalé au lead
 * front (DECISIONS-AUTRES-LOTS.md, place dans `shared` à décider).
 * Fonctions pures : elles rendent un nouvel objet, sans modifier celui reçu.
 */

/** Un message de contrôle (élément de feu tricolore). */
export interface ElementFeu {
  cle: string;
  message: string;
  /** 0 : conforme (vert), 1 : alerte (orange), 2 : erreur bloquante (rouge). */
  niveau: number;
  deblocable: boolean;
  debloquee: boolean;
}

/** Objet des feux : les messages et les clés déverrouillées. */
export interface GestionFeux {
  elements: ElementFeu[];
  clesDebloquees: string[];
}

export const FEUX_VIDES: GestionFeux = { elements: [], clesDebloquees: [] };

function booleen(valeur: unknown): boolean {
  return valeur === true || valeur === 1 || valeur === '1' || valeur === 'true';
}

function texte(valeur: unknown): string {
  return typeof valeur === 'string' || typeof valeur === 'number' ? String(valeur) : '';
}

function lireElement(brut: unknown): ElementFeu | null {
  if (typeof brut !== 'object' || brut === null) return null;
  const objet = brut as Record<string, unknown>;
  const niveau = Number(objet.niveau);
  return {
    cle: texte(objet.cle),
    message: texte(objet.message),
    niveau: Number.isFinite(niveau) ? niveau : 0,
    deblocable: booleen(objet.deblocable),
    debloquee: booleen(objet.debloquee),
  };
}

/** Lit l'objet rendu par le dialogue ; vide s'il n'en rend aucun. */
export function lireGestionFeux(brut: unknown): GestionFeux {
  if (typeof brut !== 'object' || brut === null) return FEUX_VIDES;
  const objet = brut as Record<string, unknown>;
  const elements = Array.isArray(objet.elements) ? objet.elements.map(lireElement).filter((e): e is ElementFeu => e !== null) : [];
  const clesDebloquees = Array.isArray(objet.clesDebloquees) ? objet.clesDebloquees.map(texte) : [];
  return { elements, clesDebloquees };
}

function comparerBooleens(a: boolean, b: boolean): number {
  return Number(a) - Number(b);
}

/** Règle d'origine (HierarchiserElements) : niveau décroissant, puis déblocable, débloquée, clé, message croissants. */
function premierElement(gestion: GestionFeux): ElementFeu | undefined {
  return [...gestion.elements].sort(
    (a, b) =>
      b.niveau - a.niveau ||
      comparerBooleens(a.deblocable, b.deblocable) ||
      comparerBooleens(a.debloquee, b.debloquee) ||
      a.cle.localeCompare(b.cle) ||
      a.message.localeCompare(b.message),
  )[0];
}

/**
 * Règle d'origine (Donne_CouleurAAfficher) : couleur d'après le premier message une fois triés :
 * 0 vert, 1 orange, 2 rouge, -2 rouge déverrouillable ; 1000 sans message.
 */
export function couleurAAfficher(gestion: GestionFeux): number {
  const premier = premierElement(gestion);
  if (!premier) return 1000;
  if (premier.niveau === 0) return 0;
  if (premier.niveau === 1) return 1;
  if (premier.niveau !== 2) return 1000;
  if (!premier.deblocable) return 2;
  return premier.debloquee ? 1 : -2;
}

/** Feu allumé (Gerer_Allumage_Feux) : 0 et 1000 vert, 1 orange, 2 et -2 rouge. */
export function feuAllume(gestion: GestionFeux): 'vert' | 'orange' | 'rouge' {
  const couleur = couleurAAfficher(gestion);
  if (couleur === 1) return 'orange';
  if (couleur === 2 || couleur === -2) return 'rouge';
  return 'vert';
}

/** Règle d'origine (Debloquer_TousFeuxRouge) : toute erreur bloquante (niveau 2) déverrouillable est déverrouillée. */
export function deverrouillerTous(gestion: GestionFeux): GestionFeux {
  let clesDebloquees = gestion.clesDebloquees;
  const elements = gestion.elements.map((e) => {
    if (e.niveau !== 2 || !e.deblocable) return e;
    if (!clesDebloquees.includes(e.cle)) clesDebloquees = [...clesDebloquees, e.cle];
    return { ...e, debloquee: true };
  });
  return { elements, clesDebloquees };
}

/**
 * Purger_Elements(bPurgerErreursDebloquees) : retire tous les messages. Déduction (code de l'objet des feux absent
 * des documents) : les clés déverrouillées sont gardées, sauf si `purgerDebloquees` est vrai.
 */
export function purger(gestion: GestionFeux, purgerDebloquees: boolean): GestionFeux {
  return { elements: [], clesDebloquees: purgerDebloquees ? [] : gestion.clesDebloquees };
}

/**
 * Ajouter_Element(clé, niveau, message, déblocable) : ajoute un message. Déduction (code de l'objet des feux absent
 * des documents) : un message déblocable dont la clé a été déverrouillée et gardée par la purge le reste.
 */
export function ajouterElement(gestion: GestionFeux, cle: string, niveau: number, message: string, deblocable: boolean): GestionFeux {
  const debloquee = deblocable && gestion.clesDebloquees.includes(cle);
  return { ...gestion, elements: [...gestion.elements, { cle, message, niveau, deblocable, debloquee }] };
}
