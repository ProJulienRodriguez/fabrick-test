import { BusinessError } from '../../../../core/errors/business-error';
import {
  MESSAGE_CLEF_INVALIDE,
  MESSAGE_FAMILLE_INVALIDE,
  verifierFamilleEtClef,
  verifierParametreDefini,
} from './parametre-famille-clef';

const cinquante = 'F'.repeat(50);

describe('Lecture d’un paramètre : famille et clé', () => {
  it('[COM-R3] refuse une famille vide avec le message d’origine', () => {
    expect(() => verifierFamilleEtClef('', 'CLE')).toThrow(new BusinessError('invalid', MESSAGE_FAMILLE_INVALIDE));
  });

  it('[COM-R3] refuse une famille de 51 caractères et accepte 50 caractères (borne incluse)', () => {
    expect(() => verifierFamilleEtClef(`${cinquante}X`, 'CLE')).toThrow(MESSAGE_FAMILLE_INVALIDE);
    expect(() => verifierFamilleEtClef(cinquante, 'CLE')).not.toThrow();
  });

  it('[COM-R4] refuse une clé vide ou de plus de 50 caractères avec le message d’origine', () => {
    expect(() => verifierFamilleEtClef('FAMILLE', '')).toThrow(new BusinessError('invalid', MESSAGE_CLEF_INVALIDE));
    expect(() => verifierFamilleEtClef('FAMILLE', `${cinquante}X`)).toThrow(MESSAGE_CLEF_INVALIDE);
    expect(() => verifierFamilleEtClef('FAMILLE', cinquante)).not.toThrow();
  });
});

describe('Lecture d’un paramètre : définition', () => {
  it('[COM-R5] refuse un paramètre non défini, hors lecture silencieuse, avec le message d’origine', () => {
    expect(() => verifierParametreDefini('FAM', 'CLE', false, false)).toThrow(
      new BusinessError('invalid', "Le paramètre FAM CLE n'est pas défini comme un paramètre valide"),
    );
  });

  it('[COM-R5] laisse passer sans message un paramètre non défini en lecture silencieuse', () => {
    expect(verifierParametreDefini('FAM', 'CLE', false, true)).toBe(false);
  });

  it('[COM-R7] un paramètre défini dans SYS_PARAMS_DEFINITIONS est valide', () => {
    expect(verifierParametreDefini('FAM', 'CLE', true, false)).toBe(true);
  });
});
