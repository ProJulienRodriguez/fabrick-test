import { BusinessError } from '../../../../core/errors/business-error';

/*
 * Conflit d'écriture sur une opération (DEC-26, décision du carnet « pour [OPE-R54] ») : le serveur ne pose aucun
 * verrou à la lecture ; l'écriture est refusée en conflit (409) si l'opération a été modifiée ou supprimée par un
 * autre poste depuis sa lecture.
 *
 * Origine : ZErreurBlocage (docs/origine/procedures-4.md l. 1471), appelée par Supprime_Operation
 * (HBloqueNumEnr puis « SI ZErreurBlocage() ALORS GOTO LECTURE », procedures-3.md l. 755-757), et
 * Bloque_Enregistrement ([COM-R9] HErreurBlocage, [COM-R10] HEtat() <> hEtatActif, table_operations_lignes.md l. 229).
 * Déduction : une modification passe par la suppression puis le réenregistrement de l'opération (RAD_VALIDE) ;
 * une opération modifiée ou supprimée sur un autre poste n'existe donc plus sous son identifiant. L'origine attend
 * la fin du blocage (GOTO LECTURE) ; la cible, sans verrou à la lecture, refuse avec le même message.
 */

/** Message par défaut de ZErreurBlocage (procedures-4.md l. 1471). */
export const MESSAGE_BLOCAGE = "L'enregistrement est en cours de modification sur un autre poste.";
/** Code stable du conflit d'écriture, distinct des confirmations. */
export const CODE_CONFLIT_ECRITURE = 'operation_modifiee';

/** [COM-R9] [COM-R10] L'opération (ou sa ligne) lue est-elle toujours enregistrée au moment de l'écrire ? Sinon, 409. */
export function verifierOperationNonModifiee(toujoursEnregistree: boolean): void {
  if (!toujoursEnregistree) throw new BusinessError('conflict', MESSAGE_BLOCAGE, CODE_CONFLIT_ECRITURE);
}

/**
 * [COM-R107] Supprime_Operation, échec d'écriture (bRetour faux ou exception) : HTransactionAnnule puis
 * Erreur("Suppression d'opération", sErreur) (procedures-3.md l. 876-888). sErreur est le message, déjà sans
 * détail technique, du refus d'écriture (refus de la base traduit par le cœur) ; une autre erreur est relayée telle quelle.
 */
export function erreurDeSuppression(erreur: unknown): unknown {
  if (erreur instanceof BusinessError && erreur.category === 'invalid') {
    return new BusinessError('invalid', `Suppression d'opération\n${erreur.message}`);
  }
  return erreur;
}
