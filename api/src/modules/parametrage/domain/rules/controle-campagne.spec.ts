import { BusinessError } from '../../../../core/errors/business-error';
import { MESSAGE_CHAMPS_OBLIGATOIRES, campagneManquante, verifierCampagneRenseignee } from './controle-campagne';

describe('Fiche campagne › contrôle des champs obligatoires (Controle_Fiche_Local)', () => {
  it('une campagne renseignée est acceptée', () => {
    expect(campagneManquante(2026)).toBe(false);
    expect(campagneManquante('2026')).toBe(false);
    expect(() => verifierCampagneRenseignee(2026)).not.toThrow();
  });

  it('une campagne vide, à zéro ou non numérique est refusée (Val(saisie) = 0)', () => {
    for (const saisie of [undefined, null, '', '  ', 0, '0', 'abc']) expect(campagneManquante(saisie)).toBe(true);
  });

  it('le refus porte le message d’origine en erreur de saisie', () => {
    let erreur: unknown;
    try {
      verifierCampagneRenseignee('');
    } catch (cause) {
      erreur = cause;
    }
    expect(erreur).toBeInstanceOf(BusinessError);
    expect(erreur).toMatchObject({ message: MESSAGE_CHAMPS_OBLIGATOIRES });
  });
});
