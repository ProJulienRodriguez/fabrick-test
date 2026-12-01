/*
 * Fenêtre d'origine Choix param 2 (docs/origine/
 * composant_parametres-fen_choix_param.md) : choisir une valeur dans un tableau [affichée, mémorisée]
 * reçu de l'appelant (Paramètres). Fonctions pures, sans état : l'écran (ui/ChoixParam2.tsx) les appelle.
 */

/** Une ligne du tableau d'origine tListe : [1] valeur affichée, [2] valeur mémorisée. */
export interface LigneChoixParam {
  affichee: string;
  memorisee: string;
}

/** Paramètres d'ouverture d'origine : Recup_Param(tListe, sValeur, bAutoriseSuppression = faux). */
export interface ParametresChoixParam2 {
  tListe: LigneChoixParam[];
  sValeur: string;
  bAutoriseSuppression: boolean;
}

/** Message d'origine de la fermeture de la fenêtre (Dialogue « Voulez-vous supprimer le choix ? »). */
export const QUESTION_SUPPRIMER_CHOIX_2 = 'Voulez-vous supprimer le choix ?';

function texte(valeur: unknown): string {
  if (typeof valeur === 'string') return valeur;
  if (typeof valeur === 'number') return String(valeur);
  return '';
}

/** Une ligne transmise par l'appelant : couple `[affichée, mémorisée]` ou objet `{ affichee, memorisee }`. */
function lireLigne(ligne: unknown): LigneChoixParam {
  if (Array.isArray(ligne)) return { affichee: texte(ligne[0]), memorisee: texte(ligne[1]) };
  if (typeof ligne === 'object' && ligne !== null) {
    const objet = ligne as Record<string, unknown>;
    return { affichee: texte(objet.affichee), memorisee: texte(objet.memorisee) };
  }
  return { affichee: '', memorisee: '' };
}

/** Lit les valeurs transmises par l'appelant à `ouvrir`, avec les valeurs par défaut de Recup_Param. */
export function lireParametres2(valeurs: Readonly<Record<string, unknown>>): ParametresChoixParam2 {
  const tListe = Array.isArray(valeurs.tListe) ? valeurs.tListe.map(lireLigne) : [];
  return { tListe, sValeur: texte(valeurs.sValeur), bAutoriseSuppression: valeurs.bAutoriseSuppression === true };
}

/**
 * Fin d'initialisation : « SI nNombreLigne=0 ALORS Ferme(Fen_Choix_Param) ». Ne s'applique que si
 * l'appelant a transmis le tableau (clé `tListe` présente) : ouverte sans appelant, la fenêtre
 * s'affiche vide (même déduction que ChoixParam).
 */
export function fermeAOuverture2(valeurs: Readonly<Record<string, unknown>>): boolean {
  return 'tListe' in valeurs && lireParametres2(valeurs).tListe.length === 0;
}

/** Fin d'initialisation : la ligne dont la valeur mémorisée vaut sValeur est sélectionnée (la dernière trouvée). */
export function rangPreselectionne2(tListe: readonly LigneChoixParam[], sValeur: string): number[] {
  let rang = -1;
  tListe.forEach((ligne, indice) => {
    if (ligne.memorisee === sValeur) rang = indice;
  });
  return rang >= 0 ? [rang] : [];
}

/** Liste_Param (événement 66050) : ValeurRenvoyée = ValeurAffichée + "|" + ValeurMémorisée. */
export function valeurChoisie(ligne: LigneChoixParam): string {
  return `${ligne.affichee}|${ligne.memorisee}`;
}

/**
 * Fermeture de la fenêtre. ValeurRenvoyée vaut sValeur dès la fin d'initialisation
 * (« Fen_Choix_Param..ValeurRenvoyée=sValeur ») ; si elle est vide alors que sValeur ne l'est pas :
 * question si la suppression est autorisée, sinon sValeur.
 */
export function retourFermeture(valeurRenvoyee: string, parametres: ParametresChoixParam2): { valeur: string } | 'question' {
  if (valeurRenvoyee === '' && parametres.sValeur !== '') {
    if (parametres.bAutoriseSuppression) return 'question';
    return { valeur: parametres.sValeur };
  }
  return { valeur: valeurRenvoyee };
}

/** Réponse à « Voulez-vous supprimer le choix ? » : 1 Supprimer → "", 2 Ne pas supprimer → sValeur. */
export function retourApresQuestion2(supprimer: boolean, sValeur: string): string {
  return supprimer ? '' : sValeur;
}
