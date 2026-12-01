import { BusinessError } from './errors/business-error';

/*
 * Confirmation d'une action qui l'exige (question Oui/Non de l'origine) : le serveur refuse en 409,
 * avec la question d'origine pour message et le code « confirmation_requise », tant que l'appelant
 * n'a pas confirmé ; l'interface pose la question, puis renvoie la même demande avec `confirme`.
 * Le module décide QUAND la confirmation est exigée (règle du domaine) ; le socle fournit le mécanisme.
 */
export const CODE_CONFIRMATION_REQUISE = 'confirmation_requise';

/** Refus « confirmation requise » : 409, message = question d'origine, code « confirmation_requise ». */
export class ConfirmationRequise extends BusinessError {
  constructor(question: string) {
    super('conflict', question, CODE_CONFIRMATION_REQUISE);
    this.name = 'ConfirmationRequise';
  }
}

/** Lève ConfirmationRequise (409) avec la question tant que `confirme` est faux. */
export function exigerConfirmation(confirme: boolean, question: string): void {
  if (!confirme) throw new ConfirmationRequise(question);
}

/** Exécute l'action une fois confirmée ; sinon 409 avec la question, sans rien exécuter. */
export async function executerApresConfirmation<R>(confirme: boolean, question: string, action: () => Promise<R>): Promise<R> {
  exigerConfirmation(confirme, question);
  return action();
}

/** Confirmation transmise par l'appelant : `confirme` vaut true, 1, '1' ou 'true' dans le corps ou la chaîne de requête. */
export function estConfirme(source: unknown): boolean {
  if (typeof source !== 'object' || source === null) return false;
  const valeur = (source as { confirme?: unknown }).confirme;
  return valeur === true || valeur === 1 || valeur === '1' || valeur === 'true';
}
