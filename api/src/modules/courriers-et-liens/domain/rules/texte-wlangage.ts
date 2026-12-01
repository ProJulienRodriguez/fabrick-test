/*
 * Équivalents des fonctions du langage d'origine utilisées par les règles du module (fonctions natives
 * WinDev et procédure Fichiers_Windows.Supprime_Caractere_Interdit). Purs, sans framework.
 */

/** Valeur reçue (texte, nombre, booléen, vide) lue comme le texte d'un champ de saisie ; vide → "". */
export function texteDuChamp(valeur: unknown): string {
  if (valeur === undefined || valeur === null) return '';
  return String(valeur);
}

/** SansEspace (options par défaut) : espaces retirés au début et à la fin. */
export function sansEspace(valeur: unknown): string {
  return texteDuChamp(valeur).trim();
}

/** RC du langage d'origine : retour chariot + passage à la ligne. */
export const RC = '\r\n';

/** Caractères remplacés par Supprime_Caractere_Interdit, dans l'ordre d'origine (Caract(34) est le guillemet). */
const CARACTERES_INTERDITS = ['"', '/', '\\', '*', '?', '<', '>', '|', ':', '.'];

/**
 * Fichiers_Windows.Supprime_Caractere_Interdit(sNomFichier, sCaractrereRemplacement = "")
 * (docs/origine/procedures.md l. 1369-1383) : chaque caractère interdit est remplacé.
 */
export function supprimeCaractereInterdit(nomFichier: string, remplacement = ''): string {
  let retour = nomFichier;
  for (const caractere of CARACTERES_INTERDITS) retour = retour.split(caractere).join(remplacement);
  return retour;
}
