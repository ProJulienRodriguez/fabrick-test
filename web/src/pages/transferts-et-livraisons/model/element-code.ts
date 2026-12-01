/*
 * Liste à code saisissable (modèle de champ d'origine MC_SaisieCombo : saisie du code, liste des libellés), commun aux
 * fiches bon de livraison et contrat du lot. Fonctions pures.
 */

/** Un élément de la liste : identifiant, code saisissable, libellé. */
export interface ElementCode {
  id: string;
  code: string;
  libelle: string;
}

/** Texte d'une valeur de l'API ; vide pour une valeur absente. */
export function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

/** Tri des éléments par libellé (ordre alphabétique français). */
export function parLibelle(a: ElementCode, b: ElementCode): number {
  return a.libelle.localeCompare(b.libelle, 'fr');
}

/** Positionne_Code : le code de l'élément choisi ; vide sans élément trouvé. */
export function codeDe(liste: ElementCode[], id: string): string {
  return liste.find((element) => element.id === id)?.code ?? '';
}

/** Saisie_MC › Sortie du champ : l'élément dont le code est saisi (sans tenir compte de la casse ni des espaces) ; aucun sinon. */
export function elementDuCode(liste: ElementCode[], code: string): ElementCode | undefined {
  const cherche = code.trim().toLowerCase();
  if (cherche === '') return undefined;
  return liste.find((element) => element.code.trim().toLowerCase() === cherche);
}
