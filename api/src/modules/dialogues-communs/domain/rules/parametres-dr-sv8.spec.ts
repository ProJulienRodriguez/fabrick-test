import { BusinessError } from '../../../../core/errors/business-error';
import { FAMILLE_DR_SV8, MESSAGE_CLEF_INVALIDE, MESSAGE_FAMILLE_INVALIDE, valeurEntiereDuParametre, verifierParametreLisible } from './parametres-dr-sv8';

describe('ZI_DR_SV8 › paramètres lus à l’ouverture (Parametre_Lit)', () => {
  it('[COM-R3] refuse une famille vide ou de plus de 50 caractères', () => {
    expect(() => verifierParametreLisible('', 'SV8_PRODUITDefaut', true)).toThrow(new BusinessError('invalid', MESSAGE_FAMILLE_INVALIDE));
    expect(() => verifierParametreLisible('F'.repeat(51), 'SV8_PRODUITDefaut', true)).toThrow(MESSAGE_FAMILLE_INVALIDE);
    expect(() => verifierParametreLisible('F'.repeat(50), 'SV8_PRODUITDefaut', true)).not.toThrow();
  });

  it('[COM-R3] message d’origine exact', () => {
    expect(MESSAGE_FAMILLE_INVALIDE).toBe('La famille doit être compris entre 0 et 50 caractéres');
  });

  it('[COM-R4] refuse une clé vide ou de plus de 50 caractères', () => {
    expect(() => verifierParametreLisible(FAMILLE_DR_SV8, '', true)).toThrow(new BusinessError('invalid', MESSAGE_CLEF_INVALIDE));
    expect(() => verifierParametreLisible(FAMILLE_DR_SV8, 'C'.repeat(51), true)).toThrow(MESSAGE_CLEF_INVALIDE);
    expect(() => verifierParametreLisible(FAMILLE_DR_SV8, 'C'.repeat(50), true)).not.toThrow();
  });

  it('[COM-R4] message d’origine exact', () => {
    expect(MESSAGE_CLEF_INVALIDE).toBe('La clé doit être compris entre 0 et 50 caractéres');
  });

  it('[COM-R5] refuse un paramètre absent de SYS_PARAMS_DEFINITIONS, accepte un paramètre défini', () => {
    expect(() => verifierParametreLisible(FAMILLE_DR_SV8, 'SV8_PRODUITDefaut', false)).toThrow(
      new BusinessError('invalid', "Le paramètre Apporteurs[DRSV8] SV8_PRODUITDefaut n'est pas défini comme un paramètre valide"),
    );
    expect(() => verifierParametreLisible(FAMILLE_DR_SV8, 'SV8_PRODUITDefaut', true)).not.toThrow();
  });

  it('[COM-R7] Est_Parametre_Valide à Faux (aucune ligne de SYS_PARAMS_DEFINITIONS) fait refuser la lecture, à Vrai elle passe', () => {
    let refus: unknown;
    try {
      verifierParametreLisible(FAMILLE_DR_SV8, 'ZONE_VITICOLEDefaut', false);
    } catch (erreur) {
      refus = erreur;
    }
    expect(refus).toBeInstanceOf(BusinessError);
    expect((refus as BusinessError).category).toBe('invalid');
    expect((refus as BusinessError).message).toBe("Le paramètre Apporteurs[DRSV8] ZONE_VITICOLEDefaut n'est pas défini comme un paramètre valide");
    expect(() => verifierParametreLisible(FAMILLE_DR_SV8, 'ZONE_VITICOLEDefaut', true)).not.toThrow();
  });

  it('affecte la valeur lue à un entier (vide → 0)', () => {
    expect(valeurEntiereDuParametre('100')).toBe(100);
    expect(valeurEntiereDuParametre(undefined)).toBe(0);
    expect(valeurEntiereDuParametre('')).toBe(0);
  });
});
