/*
 * Équivalents des fonctions du langage d'origine utilisées par les règles du module (fonctions natives
 * WinDev, docs/specs/fiche_cccavet4.md « Fonctions du langage »). Purs, sans framework.
 */

/** Valeur reçue (texte, nombre, booléen, vide) lue comme le texte d'un champ de saisie ; vide → "". */
export function texteDuChamp(valeur: unknown): string {
  if (valeur === undefined || valeur === null) return '';
  return String(valeur);
}

/** SansEspace (options par défaut) : espaces retirés au début et à la fin. */
export function sansEspace(valeur: string): string {
  return valeur.trim();
}

/** Complète(chaîne, n) : complétée par des espaces à droite jusqu'à n caractères, tronquée au-delà. */
export function complete(valeur: string, longueur: number): string {
  return valeur.padEnd(longueur, ' ').slice(0, longueur);
}

/**
 * Égalité très souple « ~~ » : sans tenir compte de la casse, des accents, des espaces ni de la
 * ponctuation (seuls les lettres et chiffres sont comparés).
 */
export function egalTresSouple(a: string, b: string): boolean {
  const normaliser = (valeur: string): string =>
    valeur
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, '');
  return normaliser(a) === normaliser(b);
}

/** Reste de la division par 97 d'un nombre écrit en chiffres décimaux, de longueur quelconque. */
export function modulo97(chiffres: string): number {
  let reste = 0;
  for (const chiffre of chiffres) reste = (reste * 10 + Number(chiffre)) % 97;
  return reste;
}

/** Valeur d'une liaison (combo d'identifiant) : Val(champ) = 0 compte comme « aucun ». */
export function liaisonRenseignee(valeur: unknown): boolean {
  const nombre = Number(texteDuChamp(valeur) === '' ? 0 : valeur);
  return Number.isFinite(nombre) && nombre !== 0;
}
