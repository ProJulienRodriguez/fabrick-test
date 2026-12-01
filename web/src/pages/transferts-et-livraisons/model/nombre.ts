/*
 * Lecture des décimaux servis par l'API : ils arrivent en nombre ou en chaîne (« 10.500000 ») ; `formatNombre` du socle
 * n'affiche que les nombres. Une valeur absente, nulle (`null`) ou illisible reste `undefined` (affichée vide, sans unité).
 */

/** Nombre lu depuis l'API ou une saisie (point ou virgule décimale) ; `undefined` pour une valeur vide ou illisible. */
export function lireNombre(valeur: unknown): number | undefined {
  if (typeof valeur === 'number') return Number.isFinite(valeur) ? valeur : undefined;
  if (typeof valeur !== 'string') return undefined;
  const saisi = valeur.trim().replace(',', '.');
  if (saisi === '') return undefined;
  const lu = Number(saisi);
  return Number.isFinite(lu) ? lu : undefined;
}

/** Valeur d'un champ de saisie depuis un décimal de l'API : « 10.500000 » → « 10.5 » ; vide si absente. */
export function texteNombre(valeur: unknown): string {
  const lu = lireNombre(valeur);
  return lu === undefined ? '' : String(lu);
}
