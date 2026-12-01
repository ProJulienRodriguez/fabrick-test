import { BusinessError } from '../../../../core/errors/business-error';
import {
  CODE_AVERTISSEMENTS,
  exigerConfirmationValidation,
  exigerFeuxPourValidation,
  formaterNumeroOperation,
  QUESTION_AVERTISSEMENTS,
  QUESTION_VALIDATION,
} from './validation-operation';

const rouge = { cle: 'LIB_OPE', niveau: 2 as const, message: "Libelle de l'opération non saisi" };
const orange = { cle: 'NUM_TIMBRE_OPE', niveau: 1 as const, message: 'Numéro de timbre non saisi' };

function erreur(action: () => void): BusinessError {
  try {
    action();
  } catch (e) {
    return e as BusinessError;
  }
  throw new Error('aucune erreur levée');
}

describe('RAD_VALIDE des écrans d’opération (règles pures)', () => {
  it('[OPE-R67] [OPE-R40] [OPE-R48] [OPE-R62] [OPE-R11] [OPE-R51] [OPE-R2] [OPE-R44] [OPE-R58] [OPE-R33] [OPE-R7] un feu rouge interrompt la validation avec son message', () => {
    const e = erreur(() => exigerFeuxPourValidation([orange, rouge], true));
    expect(e.category).toBe('invalid');
    expect(e.message).toBe(rouge.message);
  });

  it('[OPE-R67] un feu orange demande « Il y a des avertissements. Valider ? » tant qu’il n’est pas confirmé', () => {
    const e = erreur(() => exigerFeuxPourValidation([orange], false));
    expect(e.category).toBe('conflict');
    expect(e.code).toBe(CODE_AVERTISSEMENTS);
    expect(e.message).toBe(QUESTION_AVERTISSEMENTS);
    expect(() => exigerFeuxPourValidation([orange], true)).not.toThrow();
    expect(() => exigerFeuxPourValidation([], false)).not.toThrow();
  });

  it('[OPE-R68] [OPE-R41] [OPE-R49] [OPE-R63] [OPE-R12] [OPE-R52] [OPE-R3] [OPE-R45] [OPE-R59] [OPE-R34] [OPE-R8] la validation demande la confirmation d’origine', () => {
    const e = erreur(() => exigerConfirmationValidation(false));
    expect(e.message).toBe(QUESTION_VALIDATION);
    expect(e.code).toBe('confirmation_requise');
    expect(() => exigerConfirmationValidation(true)).not.toThrow();
  });

  it('numéro d’opération sur 9 chiffres (Genere_Num_Operation, "09d")', () => {
    expect(formaterNumeroOperation('42')).toBe('000000042');
  });
});
