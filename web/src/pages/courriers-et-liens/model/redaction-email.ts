/*
 * Préparation d'un e-mail : fonctions pures de l'écran (docs/origine/fen_redactionemail.md).
 * Le contrôle des tabulations [COU-R6] est fait par le serveur (CONTRAT-LOT.md, `POST /api/email_editon/ecrire`) :
 * l'écran reconnaît sa question et applique le remplacement choisi.
 */

/** [COU-R6] Question d'origine (ControleSaisie), renvoyée telle quelle par l'API en `400`. */
export const MESSAGE_TABULATIONS =
  "Il y a des tabulation dans l'objet et/ou le corps de l'e-mail. Voulez vous remplacer les tabulations :";

/** Choix « Par un espace » de la question [COU-R6]. */
export const SEPARATEUR_ESPACE = ' ';
/** Choix « Par 5 espaces » de la question [COU-R6]. */
export const SEPARATEUR_5_ESPACES = '     ';

/** Cible d'insertion d'un mot-clé (origine : 1 pour l'objet, 2 pour le corps ; 1 par défaut). */
export type CibleInsertion = 'objet' | 'corps';

/** [COU-R6] L'erreur de l'API est la question des tabulations (et non une autre erreur à afficher). */
export function estQuestionTabulations(messageErreur: string): boolean {
  return messageErreur.trim() === MESSAGE_TABULATIONS;
}

/** [COU-R6] Remplace toutes les tabulations du texte (origine : `remplace(texte, tab, …)`). */
export function remplacerTabulations(texte: string, remplacement: string): string {
  return texte.split('\t').join(remplacement);
}

/** Résultat d'une insertion : nouvelle valeur et sélection à poser sur le mot-clé inséré. */
export interface Insertion {
  valeur: string;
  debut: number;
  fin: number;
}

/**
 * InsererMotCle : le mot-clé remplace la sélection [debut, fin[ (positions du navigateur, à partir de 0),
 * puis il est sélectionné (origine : Curseur = début, FinCurseur = début + Taille(mot-clé)).
 * À reprendre : pour l'objet, l'origine garde à gauche `Objet de l'e-mail[[A nDebCurseur]]` alors que le corps garde
 * `Corps de l'e-mail[[a nDebCurseur-1]]` ; l'objet recevrait donc un caractère de plus à gauche du mot-clé.
 * L'écart semble une anomalie d'origine : l'insertion est ici la même pour les deux champs, l'équipe décide.
 */
export function insererMotCle(valeur: string, debut: number, fin: number, motCle: string): Insertion {
  const borneDebut = Math.max(0, Math.min(debut, valeur.length));
  const borneFin = Math.max(borneDebut, Math.min(fin, valeur.length));
  return {
    valeur: valeur.slice(0, borneDebut) + motCle + valeur.slice(borneFin),
    debut: borneDebut,
    fin: borneDebut + motCle.length,
  };
}

/** Ligne de la liste des mots-clés (origine : colonnes Libelle, motcle, table, Subdivision). */
export interface MotCle {
  libelle: string;
  motCle: string;
  table: string;
  subdivision: string;
}

/** Recherche de la maquette (ajout) : mots-clés dont le libellé ou la table contient le texte, sans casse. */
export function filtrerMotsCles(lignes: readonly MotCle[], recherche: string): MotCle[] {
  const texte = recherche.trim().toLocaleLowerCase('fr');
  if (!texte) return [...lignes];
  return lignes.filter(
    (ligne) => ligne.libelle.toLocaleLowerCase('fr').includes(texte) || ligne.table.toLocaleLowerCase('fr').includes(texte),
  );
}
