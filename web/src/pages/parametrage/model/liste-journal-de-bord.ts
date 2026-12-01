/*
 * Liste du journal de bord (docs/origine/fen_listejournaldebord.md, procédure Remplir_Liste) :
 * ordre d'affichage d'origine et recherche ajoutée par la maquette validée.
 */
import type { JournalDeBord } from '../../../entities/journal-de-bord';

/** Compare deux textes en ordre décroissant ; une valeur absente passe après les autres. */
function decroissant(a: string | undefined, b: string | undefined): number {
  if (a === b) return 0;
  if (a === undefined || a === '') return 1;
  if (b === undefined || b === '') return -1;
  if (a < b) return 1;
  return -1;
}

/**
 * Ordre d'origine : « DateHeureServeur DESC, DateHeureLocale DESC, NumAction DESC »
 * (Remplir_Liste). Les dates arrivent de l'API en ISO : l'ordre du texte est celui des dates.
 */
export function trierJournal(lignes: readonly JournalDeBord[]): JournalDeBord[] {
  return [...lignes].sort(
    (a, b) =>
      decroissant(a.DateHeureServeur, b.DateHeureServeur) ||
      decroissant(a.DateHeureLocale, b.DateHeureLocale) ||
      (b.NumAction ?? Number.NEGATIVE_INFINITY) - (a.NumAction ?? Number.NEGATIVE_INFINITY),
  );
}

/**
 * Recherche de la maquette validée (« Action, utilisateur ou poste ») : absente de l'origine,
 * elle filtre les lignes chargées sur l'action, l'utilisateur et le nom du poste, sans casse.
 */
export function filtrerJournal(lignes: readonly JournalDeBord[], recherche: string): JournalDeBord[] {
  const cherche = recherche.trim().toLocaleLowerCase('fr-FR');
  if (cherche === '') return [...lignes];
  return lignes.filter((ligne) =>
    [ligne.Libelle_Action, ligne.Utilisateur, ligne.NomMachine].some((valeur) => (valeur ?? '').toLocaleLowerCase('fr-FR').includes(cherche)),
  );
}
