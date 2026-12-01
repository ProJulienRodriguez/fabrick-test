/*
 * Lecture des identifiants et des entiers tels que la base les renvoie : un BIGINT arrive en chaîne (« 100 »),
 * un INTEGER en nombre, une liaison vide en NULL (« aucun » = 0 à l'origine).
 */

/** Identifiant ou entier reçu : nombre, chaîne de la base ou vide. */
export type ValeurEntiere = number | string | null | undefined;

/** Valeur entière (0 pour une valeur vide ou illisible, comme une liaison « aucun » de l'origine). */
export function entier(valeur: ValeurEntiere): number {
  if (valeur === null || valeur === undefined || valeur === '') return 0;
  const nombre = Number(valeur);
  return Number.isFinite(nombre) ? nombre : 0;
}

/** Deux identifiants désignent-ils la même ligne (« 100 » et 100 sont égaux) ? */
export function memeIdentifiant(a: ValeurEntiere, b: ValeurEntiere): boolean {
  return entier(a) === entier(b);
}
