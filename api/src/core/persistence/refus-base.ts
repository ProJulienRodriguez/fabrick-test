import { BusinessError } from '../errors/business-error';

/*
 * Refus de la base (SQLSTATE classes 22 : donnée invalide, 23 : contrainte) traduits en erreurs
 * de saisie (400), sans détail technique (ni requête, ni nom de contrainte). Messages de la
 * cible, absents de l'origine : un module les remplace par le message d'origine quand il existe.
 */
export const MESSAGES_REFUS_BASE = {
  obligatoire: 'Valeur obligatoire non renseignée',
  doublon: 'Cette valeur existe déjà.',
  lienAbsent: "La valeur choisie ne correspond à aucun élément existant.",
  lienUtilise: 'Cet élément est utilisé ailleurs : il ne peut pas être supprimé.',
  tropLongue: 'Une valeur saisie est trop longue.',
  invalide: "Une valeur saisie n'est pas valide.",
} as const;

/** Opération qui a provoqué le refus : un lien refusé n'a pas le même sens en écriture et en suppression. */
export type OperationBase = 'ecriture' | 'suppression';

/** Code d'erreur PostgreSQL (SQLSTATE), absent pour une erreur qui ne vient pas de la base. */
export function sqlState(error: unknown): string | undefined {
  const code = (error as { code?: unknown } | null)?.code;
  return typeof code === 'string' ? code : undefined;
}

function message(etat: string, colonne: unknown, operation: OperationBase): string {
  switch (etat) {
    case '23502':
      return typeof colonne === 'string' ? `${MESSAGES_REFUS_BASE.obligatoire} : ${colonne}.` : `${MESSAGES_REFUS_BASE.obligatoire}.`;
    case '23505':
      return MESSAGES_REFUS_BASE.doublon;
    case '23503':
      return operation === 'suppression' ? MESSAGES_REFUS_BASE.lienUtilise : MESSAGES_REFUS_BASE.lienAbsent;
    case '22001':
      return MESSAGES_REFUS_BASE.tropLongue;
    default:
      return MESSAGES_REFUS_BASE.invalide;
  }
}

/** Table (42P01) ou colonne (42703) inconnue de la base : structure pas encore créée par database/schema.sql. */
const STRUCTURE_ABSENTE = ['42P01', '42703'];

/** Message de la cible (absent de l'origine) : nomme la table du dépôt quand elle est connue, sans requête ni pile. */
export function messageStructureAbsente(table?: string): string {
  const designation = table === undefined ? 'leur table' : `la table « ${table} »`;
  return `Données indisponibles : ${designation} n'est pas encore créée dans la base.`;
}

/**
 * Refus de la base → BusinessError 'invalid' (message sans détail technique) ; table ou colonne absente →
 * BusinessError 'not_implemented' (501, message explicite au lieu d'un 500 muet) ; toute autre erreur inchangée.
 */
export function refusDeLaBase(error: unknown, operation: OperationBase = 'ecriture', table?: string): unknown {
  const etat = sqlState(error) ?? '';
  if (STRUCTURE_ABSENTE.includes(etat)) return new BusinessError('not_implemented', messageStructureAbsente(table));
  if (!etat.startsWith('22') && !etat.startsWith('23')) return error;
  return new BusinessError('invalid', message(etat, (error as { column?: unknown }).column, operation));
}
