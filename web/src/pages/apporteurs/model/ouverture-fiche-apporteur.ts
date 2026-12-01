/*
 * Ouverture de la fiche apporteur (docs/origine/fiche_apporteurs.md, Déclarations globales :
 * `MaFenêtre(sModeOuverture="Modif", sFiltre="")`, classe de fiche ouverte sur APPORTEURS filtrée par sFiltre).
 * La liste des apporteurs transmet le mode et les identifiants choisis (`Genere_Filtre`, séparés par « | »).
 * Fonctions pures : elles ne modifient pas les valeurs reçues.
 */
import type { Apporteurs } from '../../../entities/apporteurs';

/** Modes d'ouverture de la fiche (sModeOuverture). */
export type ModeFicheApporteur = 'Création' | 'Modif' | 'Visu';

/** Ouverture lue dans les valeurs du dialogue : mode et filtre (null : pas de filtre, tous les apporteurs). */
export interface OuvertureFicheApporteur {
  mode: ModeFicheApporteur;
  ids: number[] | null;
}

/** Fiche à afficher : apporteurs parcourus (dans l'ordre du filtre), rang affiché et identifiants absents. */
export interface ParcoursFicheApporteur {
  parcours: Apporteurs[];
  rang: number;
  /** Identifiants du filtre absents des apporteurs lus. */
  absents: number[];
}

function identifiant(texte: string): number | undefined {
  const n = Number(texte.trim());
  return Number.isInteger(n) && n > 0 ? n : undefined;
}

/**
 * Mode et filtre reçus de l'appelant. Sans valeur reçue (accès direct par l'adresse), comme les valeurs par
 * défaut de l'origine : « Modif », filtre vide (tous les apporteurs). Un mode inconnu vaut « Modif ».
 */
export function lireOuvertureFicheApporteur(valeurs: Readonly<Record<string, unknown>>): OuvertureFicheApporteur {
  const mode: ModeFicheApporteur = valeurs.mode === 'Création' || valeurs.mode === 'Visu' ? valeurs.mode : 'Modif';
  const brut = typeof valeurs.ids === 'string' || typeof valeurs.ids === 'number' ? String(valeurs.ids) : '';
  const ids = brut
    .split('|')
    .map(identifiant)
    .filter((id): id is number => id !== undefined);
  return { mode, ids: mode === 'Création' || ids.length === 0 ? null : ids };
}

/**
 * Fiche non modifiable : consultation (« Visu »), ou filtre reçu dont aucun apporteur ne figure dans la liste lue
 * (la fiche s'affiche alors vide, au lieu d'un chargement sans fin, et n'écrit rien).
 */
export function ficheEnLectureSeule(mode: ModeFicheApporteur, filtre: readonly number[] | null, nombreParcourus: number, listeLue: boolean): boolean {
  if (mode === 'Visu') return true;
  return mode === 'Modif' && listeLue && filtre !== null && nombreParcourus === 0;
}

/**
 * Après la création d'un apporteur, la fiche passe en modification sur lui : il rejoint la fin du filtre reçu
 * (s'il y en a un), sinon il est le dernier de tous les apporteurs (`nombreAvant` : apporteurs avant la création).
 */
export function parcoursApresCreation(filtre: readonly number[] | null, idCree: number | undefined, nombreAvant: number): { filtre: number[] | null; rang: number } {
  if (filtre === null || idCree === undefined) return { filtre: filtre === null ? null : [...filtre], rang: nombreAvant };
  return { filtre: [...filtre, idCree], rang: filtre.length };
}

/**
 * Apporteurs parcourus par Premier, Précédent, Suivant et Dernier : ceux du filtre, dans l'ordre reçu, ou tous
 * sans filtre ; la fiche s'ouvre sur le premier (rang 0).
 */
export function parcoursFicheApporteur(apporteurs: readonly Apporteurs[], ids: readonly number[] | null): ParcoursFicheApporteur {
  if (ids === null) return { parcours: [...apporteurs], rang: 0, absents: [] };
  const parId = new Map(apporteurs.map((a) => [a.IDAPPORTEURS, a] as const));
  const parcours: Apporteurs[] = [];
  const absents: number[] = [];
  for (const id of ids) {
    const apporteur = parId.get(id);
    if (apporteur) parcours.push(apporteur);
    else absents.push(id);
  }
  return { parcours, rang: 0, absents };
}
