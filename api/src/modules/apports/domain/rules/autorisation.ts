import { BusinessError } from '../../../../core/errors/business-error';

/*
 * [COM-R6] Gestion_Niveau_Securite.Demande_Autorisation(nNiveauDemande [, sTitre, sQuestion]) : saisie du mot de passe,
 * puis contrôle du niveau accordé. Même convention que les autres modules (socle, operations-de-cave) : sans mot de
 * passe, la demande revient à l'interface (409, code « autorisation_requise », question d'origine en message).
 */

/** Code renvoyé quand le mot de passe n'a pas été saisi. */
export const CODE_AUTORISATION_REQUISE = 'autorisation_requise';
/** Demande_Autorisation(3) : niveau demandé par la suppression des apports et l'affectation du degré. */
export const NIVEAU_PROTEGE = 3;
export const QUESTION_MOT_DE_PASSE = 'Mot de passe :';

/** Question affichée : « Mot de passe : », suivie de la question de l'appelant s'il en fournit une (déduction : format du socle). */
export function questionMotDePasse(question?: string): string {
  return question ? `${QUESTION_MOT_DE_PASSE}\n${question}` : QUESTION_MOT_DE_PASSE;
}

/** [COM-R6] SansEspace(sMotDePasse) <> "" : sans mot de passe, la demande revient à l'interface. */
export function exigerMotDePasse(motDePasse: string | undefined, question?: string): asserts motDePasse is string {
  if ((motDePasse ?? '').trim() === '') throw new BusinessError('conflict', questionMotDePasse(question), CODE_AUTORISATION_REQUISE);
}

/** [COM-R6] SI PAS (nNiveauAccorde > 0 ET nNiveauAccorde <= nNiveauDemande) → « Accès protégé niveau [nNiveauDemande] refusé. » */
export function verifierNiveauAccorde(niveauAccorde: number, niveauDemande: number): void {
  if (!(niveauAccorde > 0 && niveauAccorde <= niveauDemande)) throw new BusinessError('invalid', `Accès protégé niveau ${niveauDemande} refusé.`);
}
