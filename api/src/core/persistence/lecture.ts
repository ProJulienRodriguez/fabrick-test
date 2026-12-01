import { z } from 'zod';
import { liaisonVersBase } from '../conversions';
import { BusinessError } from '../errors/business-error';
import { parseOrBadRequest } from '../validation';

/*
 * Lecture paginée et filtrée d'une ressource : page (à partir de 1), taille, filtres d'égalité sur
 * les propriétés de l'entité, tri sur une propriété. Opt-in : une route qui renvoie aujourd'hui un
 * tableau le garde ; une route de liste paginée renvoie une Page.
 */
export type ValeurFiltre = string | number | boolean | null;

export interface Lecture {
  page: number;
  taille: number;
  /** Égalité stricte par propriété ; null : propriété vide (IS NULL). */
  filtres: Readonly<Record<string, ValeurFiltre>>;
  tri?: { propriete: string; sens: 'asc' | 'desc' };
}

export interface Page<T> {
  elements: T[];
  total: number;
  page: number;
  taille: number;
}

export const TAILLE_PAR_DEFAUT = 50;
export const TAILLE_MAX = 500;
/** Message de la cible, absent de l'origine. */
export const MESSAGE_CRITERE_INCONNU = 'Critère de lecture inconnu';

const PARAMETRES = ['page', 'taille', 'tri', 'sens'];

const SchemaPagination = z.object({
  page: z.coerce.number().int().min(1).default(1),
  taille: z.coerce.number().int().min(1).max(TAILLE_MAX).default(TAILLE_PAR_DEFAUT),
  tri: z.string().optional(),
  sens: z.enum(['asc', 'desc']).default('asc'),
});

/** Critère refusé (400) : propriété absente de la ressource. */
export function critereInconnu(propriete: string): BusinessError {
  return new BusinessError('invalid', `${MESSAGE_CRITERE_INCONNU} : ${propriete}.`);
}

/**
 * Lecture demandée par la chaîne de requête (?page=2&taille=20&tri=Libelle&sens=desc&Code=FR) :
 * page, taille, tri et sens, puis un filtre par propriété connue ; une autre clé est refusée (400).
 */
export function lireLecture(requete: unknown, proprietes: readonly string[]): Lecture {
  const source = (typeof requete === 'object' && requete !== null ? requete : {}) as Record<string, unknown>;
  const { page, taille, tri, sens } = parseOrBadRequest(SchemaPagination, source);
  if (tri !== undefined && !proprietes.includes(tri)) throw critereInconnu(tri);
  const filtres: Record<string, ValeurFiltre> = {};
  for (const [cle, valeur] of Object.entries(source)) {
    if (PARAMETRES.includes(cle)) continue;
    if (!proprietes.includes(cle) || typeof valeur !== 'string') throw critereInconnu(cle);
    filtres[cle] = valeur;
  }
  return { page, taille, filtres, tri: tri === undefined ? undefined : { propriete: tri, sens } };
}

/** Valeur d'un filtre sur une propriété : une liaison « aucun » (0, '') cherche NULL, comme en base. */
export function valeurDuFiltre(propriete: string, valeur: ValeurFiltre, liaisons: ReadonlySet<string>): ValeurFiltre {
  return liaisons.has(propriete) ? (liaisonVersBase(valeur) as ValeurFiltre) : valeur;
}

function egal(valeurLigne: unknown, filtre: ValeurFiltre): boolean {
  if (filtre === null) return valeurLigne === null || valeurLigne === undefined;
  return valeurLigne !== null && valeurLigne !== undefined && String(valeurLigne) === String(filtre);
}

/** Ordre de PostgreSQL par défaut : vides en dernier, nombres par valeur, textes en français. */
export function comparer(a: unknown, b: unknown): number {
  const videA = a === null || a === undefined;
  const videB = b === null || b === undefined;
  if (videA || videB) return Number(videA) - Number(videB);
  if (typeof a === 'number' && typeof b === 'number') return a - b;
  return String(a).localeCompare(String(b), 'fr');
}

/** Page d'un ensemble de lignes en mémoire : filtres, tri (copie, l'ensemble n'est pas modifié), découpe. */
export function paginer<T extends object>(lignes: readonly T[], lecture: Lecture, liaisons: ReadonlySet<string> = new Set()): Page<T> {
  const criteres = Object.entries(lecture.filtres).map(([propriete, valeur]) => [propriete, valeurDuFiltre(propriete, valeur, liaisons)] as const);
  const retenues = lignes.filter((ligne) => criteres.every(([propriete, valeur]) => egal((ligne as Record<string, unknown>)[propriete], valeur)));
  const tri = lecture.tri;
  const ordonnees = tri
    ? [...retenues].sort((a, b) => {
        const ordre = comparer((a as Record<string, unknown>)[tri.propriete], (b as Record<string, unknown>)[tri.propriete]);
        return tri.sens === 'desc' ? -ordre : ordre;
      })
    : retenues;
  const debut = (lecture.page - 1) * lecture.taille;
  return { elements: ordonnees.slice(debut, debut + lecture.taille), total: retenues.length, page: lecture.page, taille: lecture.taille };
}
