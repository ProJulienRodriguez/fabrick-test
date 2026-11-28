/*
 * Erreur métier : le domaine et l'application expriment une CATÉGORIE de problème, sans
 * connaître HTTP. Le filtre du socle (business-error.filter.ts) la traduit en statut. Le message
 * est destiné à l'utilisateur final : l'interface l'affiche tel quel.
 */
export type ErrorCategory = 'invalid' | 'not_found' | 'conflict' | 'forbidden' | 'not_implemented';

export class BusinessError extends Error {
  constructor(
    readonly category: ErrorCategory,
    message: string,
  ) {
    super(message);
    this.name = 'BusinessError';
  }
}
