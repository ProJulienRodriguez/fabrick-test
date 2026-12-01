import { BusinessError } from '../../../../core/errors/business-error';
import { campagneRetenue, campagneRetireLaLigne, MESSAGE_CAMPAGNE_SUR_4_CHIFFRES, verifierCampagneSaisie } from './campagne-saisie';

describe('campagne saisie dans les grilles ZI_DR_SV8 et ZI_COLLECTE (CAMPAGNE, entrée et sortie du champ)', () => {
  it('refuse une campagne de moins de 4 chiffres (CAMPAGNE < 1000, RepriseSaisie)', () => {
    expect(() => verifierCampagneSaisie(999)).toThrow(new BusinessError('invalid', MESSAGE_CAMPAGNE_SUR_4_CHIFFRES));
    expect(() => verifierCampagneSaisie('25')).toThrow(BusinessError);
  });

  it('accepte une campagne de 4 chiffres, borne 1000 comprise', () => {
    expect(() => verifierCampagneSaisie(1000)).not.toThrow();
    expect(() => verifierCampagneSaisie(2025)).not.toThrow();
  });

  it('ne refuse pas la campagne 0 : elle retire la ligne', () => {
    expect(() => verifierCampagneSaisie(0)).not.toThrow();
    expect(campagneRetireLaLigne(0)).toBe(true);
    expect(campagneRetireLaLigne(2025)).toBe(false);
  });

  it('garde la campagne d’une ligne déjà enregistrée (IDDECLARATION_RECOLTE > 0 : RepriseSaisie à l’entrée)', () => {
    expect(campagneRetenue(2024, 2025, true)).toBe(2024);
    expect(campagneRetenue(undefined, 2025, false)).toBe(2025);
  });
});
