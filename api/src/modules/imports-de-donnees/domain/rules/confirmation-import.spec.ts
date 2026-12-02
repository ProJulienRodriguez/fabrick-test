import { CODE_CONFIRMATION_REQUISE } from '../../../../core/confirmation';
import { BusinessError } from '../../../../core/errors/business-error';
import {
  confirmerImport,
  QUESTION_IMPORT_APPORTEURS,
  QUESTION_IMPORT_APPORTS,
  QUESTION_IMPORT_COLLECTES,
  QUESTION_IMPORT_CONTACTS,
  QUESTION_IMPORT_VIOLES,
} from './confirmation-import';

/** Erreur levée par `action`, ou undefined. */
function erreurDe(action: () => void): BusinessError | undefined {
  try {
    action();
    return undefined;
  } catch (erreur) {
    return erreur as BusinessError;
  }
}

describe('Confirmation des imports (RAD_VALIDE des écrans d’import)', () => {
  it.each([
    ['[IMP-R6]', QUESTION_IMPORT_CONTACTS, "Confirmez-vous l'importation du fichier contact ?"],
    ['[IMP-R30]', QUESTION_IMPORT_APPORTEURS, "Confirmez-vous l'importation du fichier apporteur ?"],
    ['[IMP-R42]', QUESTION_IMPORT_VIOLES, "Confirmez-vous l'importation des fichiers de Violes ?"],
    ['[IMP-R34]', QUESTION_IMPORT_COLLECTES, "Confirmez-vous l'importation des collectes ?"],
    ['[IMP-R52]', QUESTION_IMPORT_APPORTS, "Valider l'import des tickets valides?"],
  ])('%s sans confirmation, l’import est refusé avec la question d’origine mot pour mot', (_id, question, attendu) => {
    const erreur = erreurDe(() => confirmerImport(false, question));
    expect(erreur).toBeInstanceOf(BusinessError);
    expect(erreur?.category).toBe('conflict');
    expect(erreur?.code).toBe(CODE_CONFIRMATION_REQUISE);
    expect(erreur?.message).toBe(attendu);
  });

  it('[IMP-R6] confirmé (réponse « Importer »), l’import continue', () => {
    expect(() => confirmerImport(true, QUESTION_IMPORT_CONTACTS)).not.toThrow();
  });
});
