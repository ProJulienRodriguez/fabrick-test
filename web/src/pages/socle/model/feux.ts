/*
 * Feux des contrôles d'un écran appelant (objet de gestion des feux tricolores de l'origine,
 * `Gestion_FeuxTricolores.wdc`) : liste des messages produits par les règles métier de l'appelant,
 * tenue en mémoire par lui et transmise à la page « Détail des messages ». Rien n'est enregistré :
 * l'origine ne fait que modifier cet objet en mémoire, que l'appelant relit au retour.
 * Fonctions pures : elles rendent un nouvel objet, sans modifier celui reçu.
 */

/** Un message de contrôle (élément de feu tricolore). */
export interface ElementFeu {
  /** Clé du message. */
  cle: string;
  /** Texte du message. */
  message: string;
  /** 0 : conforme (vert), 1 : alerte (orange), 2 : erreur bloquante (rouge). */
  niveau: number;
  /** L'erreur bloquante peut être déverrouillée. */
  deblocable: boolean;
  /** L'erreur bloquante est déverrouillée. */
  debloquee: boolean;
}

/** Objet transmis par l'appelant : les messages et les clés déverrouillées. */
export interface GestionFeux {
  elements: ElementFeu[];
  clesDebloquees: string[];
}

/** Feu affiché pour une ligne ou pour l'ensemble. */
export type Feu = 'vert' | 'orange' | 'rouge';

const VIDE: GestionFeux = { elements: [], clesDebloquees: [] };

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

/** Lit l'objet reçu de l'appelant ; vide s'il n'en a transmis aucun (page ouverte directement). */
export function lireGestionFeux(brut: unknown): GestionFeux {
  if (typeof brut !== 'object' || brut === null) return VIDE;
  const objet = brut as Record<string, unknown>;
  const elements = Array.isArray(objet.elements) ? objet.elements.map(lireElement).filter((e): e is ElementFeu => e !== null) : [];
  const clesDebloquees = Array.isArray(objet.clesDebloquees) ? objet.clesDebloquees.map(texte) : [];
  return { elements, clesDebloquees };
}

function comparerBooleens(a: boolean, b: boolean): number {
  return Number(a) - Number(b);
}

/**
 * Règle d'origine (Gestion_FeuxTricolores.HierarchiserElements) : tri des messages sur
 * « -nNiveau;bDesactivable;bDesactive;sCle;sMessage » (niveau décroissant, puis les autres croissants).
 */
export function hierarchiser(gestion: GestionFeux): GestionFeux {
  const elements = [...gestion.elements].sort(
    (a, b) =>
      b.niveau - a.niveau ||
      comparerBooleens(a.deblocable, b.deblocable) ||
      comparerBooleens(a.debloquee, b.debloquee) ||
      a.cle.localeCompare(b.cle) ||
      a.message.localeCompare(b.message),
  );
  return { ...gestion, elements };
}

/**
 * Règle d'origine (Gestion_FeuxTricolores.Donne_CouleurAAfficher) : couleur d'après le premier message
 * une fois triés : 0 vert, 1 orange, 2 rouge, -2 rouge déverrouillable ; 1000 sans message.
 */
export function couleurAAfficher(gestion: GestionFeux): number {
  const premier = hierarchiser(gestion).elements[0];
  if (!premier) return 1000;
  if (premier.niveau === 0) return 0;
  if (premier.niveau === 1) return 1;
  if (premier.niveau !== 2) return 1000;
  if (!premier.deblocable) return 2;
  return premier.debloquee ? 1 : -2;
}

/**
 * Règle d'origine (Gestion_FeuxTricolores.Controle_Feux, appelée en silencieux par la page) : faux sur
 * rouge (2 ou -2), vrai sinon (orange silencieux : valeur renvoyée par défaut, vrai).
 */
export function controleFeuxSilencieux(gestion: GestionFeux): boolean {
  const couleur = couleurAAfficher(gestion);
  return couleur !== 2 && couleur !== -2;
}

/** Feu d'une ligne (remplissage de la liste des messages, `selon nNiveau`). */
export function feuDeLigne(element: ElementFeu): Feu {
  if (element.niveau === 0) return 'vert';
  if (element.niveau === 1) return 'orange';
  return element.deblocable && element.debloquee ? 'orange' : 'rouge';
}

/** Bouton « Verrouiller » visible sur la ligne : erreur bloquante déverrouillable et déverrouillée. */
export function peutVerrouiller(element: ElementFeu): boolean {
  return element.niveau === 2 && element.deblocable && element.debloquee;
}

/** Bouton « Déverrouiller » visible sur la ligne : erreur bloquante déverrouillable et verrouillée. */
export function peutDeverrouiller(element: ElementFeu): boolean {
  return element.niveau === 2 && element.deblocable && !element.debloquee;
}

function ajouterCle(cles: string[], cle: string): string[] {
  return cles.includes(cle) ? cles : [...cles, cle];
}

/** Règle d'origine (Gestion_FeuxTricolores.DeVerouiller) : le message de la clé est déverrouillé. */
export function deverrouiller(gestion: GestionFeux, cle: string): GestionFeux {
  return {
    elements: gestion.elements.map((e) => (e.cle === cle ? { ...e, debloquee: true } : e)),
    clesDebloquees: ajouterCle(gestion.clesDebloquees, cle),
  };
}

/** Règle d'origine (Gestion_FeuxTricolores.Verouiller) : le message de la clé est verrouillé. */
export function verrouiller(gestion: GestionFeux, cle: string): GestionFeux {
  return {
    elements: gestion.elements.map((e) => (e.cle === cle ? { ...e, debloquee: false } : e)),
    clesDebloquees: gestion.clesDebloquees.filter((c) => c !== cle),
  };
}

/** Règle d'origine (Gestion_FeuxTricolores.VerouillerTous) : tous les messages déverrouillables sont verrouillés. */
export function verrouillerTous(gestion: GestionFeux): GestionFeux {
  return {
    elements: gestion.elements.map((e) => (e.deblocable ? { ...e, debloquee: false } : e)),
    clesDebloquees: [],
  };
}

/**
 * Règle d'origine (Gestion_FeuxTricolores.Debloquer_TousFeuxRouge) : toute erreur bloquante (niveau 2)
 * déverrouillable est déverrouillée.
 */
export function deverrouillerTous(gestion: GestionFeux): GestionFeux {
  let clesDebloquees = gestion.clesDebloquees;
  const elements = gestion.elements.map((e) => {
    if (e.niveau !== 2 || !e.deblocable) return e;
    clesDebloquees = ajouterCle(clesDebloquees, e.cle);
    return { ...e, debloquee: true };
  });
  return { elements, clesDebloquees };
}
