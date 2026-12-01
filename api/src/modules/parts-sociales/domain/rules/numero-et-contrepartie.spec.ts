import {
  contrepartieAttendue,
  mouvementDeContrepartie,
  numeroContrepartie,
  numeroPrincipal,
  prefixeNumerique,
  prochainPrefixe,
} from './numero-et-contrepartie';

describe('Numéro d’ordre et contrepartie (Trigger_PARTS_HISTORIQUE_MVT, mise en œuvre du référent)', () => {
  it('le préfixe est le numéro sans son dernier chiffre, s’il est numérique', () => {
    expect(prefixeNumerique('000000121')).toBe('00000012');
    expect(prefixeNumerique('Essai')).toBeUndefined();
    expect(prefixeNumerique('')).toBeUndefined();
  });

  it('le prochain préfixe est le plus grand préfixe numérique + 1, largeur gardée', () => {
    expect(prochainPrefixe(['000000101', '000000122', 'Essai', null])).toBe('00000013');
    expect(prochainPrefixe(['91', '101'])).toBe('11');
    expect(prochainPrefixe([])).toBe('1');
  });

  it('le principal finit par 1, sa contrepartie par 2', () => {
    expect(numeroPrincipal('00000013')).toBe('000000131');
    expect(numeroContrepartie('00000013')).toBe('000000132');
  });

  it('une contrepartie n’est attendue que pour un code à contrepartie et une contrepartie renseignée', () => {
    expect(contrepartieAttendue({ sens: 'D', contrepartie: true }, { IDAPPORTEURS_CONTREPARTIE: 101 })).toBe(true);
    expect(contrepartieAttendue({ sens: 'D', contrepartie: true }, { IDAPPORTEURS_CONTREPARTIE: 0 })).toBe(false);
    expect(contrepartieAttendue({ sens: 'D', contrepartie: false }, { IDAPPORTEURS_CONTREPARTIE: 101 })).toBe(false);
    expect(contrepartieAttendue(undefined, { IDAPPORTEURS_CONTREPARTIE: 101 })).toBe(false);
  });

  it('la contrepartie inverse les apporteurs, permute débit et crédit, recopie le reste et n’est pas validée', () => {
    const principal = {
      IDPARTS_HISTORIQUE: 7,
      CAMPAGNE: 2025,
      NUM_ORDRE: '000000131',
      NUM_FOLIO: 'F-1',
      DATE_MVT: '2025-08-15',
      IDPARTS_CODEMVT: 101,
      IDPARTS_TYPE: 100,
      IDAPPORTEURS: 101,
      IDAPPORTEURS_CONTREPARTIE: 100,
      DEBIT: 2,
      CREDIT: 0,
      LIBELLE: 'Cession',
      OBSERVATION: 'Obs',
      MOUVEMENT_VALIDE: true,
    };
    expect(mouvementDeContrepartie(principal, '00000013')).toEqual({
      CAMPAGNE: 2025,
      NUM_ORDRE: '000000132',
      NUM_FOLIO: 'F-1',
      DATE_MVT: '2025-08-15',
      IDPARTS_CODEMVT: 101,
      IDPARTS_TYPE: 100,
      IDAPPORTEURS: 100,
      IDAPPORTEURS_CONTREPARTIE: 101,
      DEBIT: 0,
      CREDIT: 2,
      LIBELLE: 'Cession',
      OBSERVATION: 'Obs',
      MOUVEMENT_VALIDE: false,
    });
  });
});
