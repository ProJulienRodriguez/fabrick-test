import { BusinessError } from '../../../../core/errors/business-error';
import {
  CODE_AUTORISATION_REQUISE,
  exigerMotDePasse,
  MESSAGE_ENREGISTREMENT_BLOQUE,
  QUESTION_MOT_DE_PASSE,
  verifierEnregistrementLibre,
  verifierNiveauAccorde,
} from './devalidation';

describe('Dévalider un mouvement (Btn_Debloque)', () => {
  it('[COM-R6] sans mot de passe, la question d’origine revient à l’interface, sans refus', () => {
    expect.assertions(2);
    try {
      exigerMotDePasse('  ');
    } catch (erreur) {
      expect(erreur).toEqual(new BusinessError('conflict', QUESTION_MOT_DE_PASSE));
      expect((erreur as BusinessError).code).toBe(CODE_AUTORISATION_REQUISE);
    }
  });

  it('[COM-R6] un niveau accordé nul ou supérieur au niveau demandé est refusé : « Accès protégé niveau 3 refusé. »', () => {
    expect(() => verifierNiveauAccorde(0, 3)).toThrow(new BusinessError('invalid', 'Accès protégé niveau 3 refusé.'));
    expect(() => verifierNiveauAccorde(4, 3)).toThrow('Accès protégé niveau 3 refusé.');
  });

  it('[COM-R6] un niveau accordé entre 1 et le niveau demandé est accepté (bornes incluses)', () => {
    expect(() => verifierNiveauAccorde(1, 3)).not.toThrow();
    expect(() => verifierNiveauAccorde(3, 3)).not.toThrow();
  });

  it('[COM-R9] [COM-R10] un enregistrement bloqué par un autre poste est refusé avec le message de ZErreurBlocage', () => {
    expect(() => verifierEnregistrementLibre(false)).toThrow(new BusinessError('conflict', MESSAGE_ENREGISTREMENT_BLOQUE));
    expect(() => verifierEnregistrementLibre(true)).not.toThrow();
  });
});
