/*
 * Source provisoire de la liste des écrans de l'application (page « Restauration des paramètres par
 * défaut d'affichage »).
 *
 * Origine : à l'ouverture, l'écran énumère les fenêtres du projet, ajoute une ligne par fenêtre (case
 * décochée + nom) et trie la liste par nom.
 *
 * À reprendre : la liste des pages est tenue par le cadre (app/routes.ts), qu'une page ne peut pas
 * importer (couches FSD), et aucune opération d'API ne la fournit. Le lead front la fournira par le
 * socle d'interface à l'intégration (consigne de l'équipe) et remplacera cette source, qui rend une
 * liste vide sans rien inventer.
 */

/** Noms des écrans de l'application, triés par nom (tri de l'origine). */
export function listerEcransApplication(): string[] {
  const ecrans: string[] = [];
  return [...ecrans].sort((a, b) => a.localeCompare(b, 'fr'));
}
