import { bbanVersRib, donneCleBban, majRib } from './cle-bban';

// BBAN fictifs (code banque 99999 inexistant).
const BBAN = '99999000010000000000115';

describe('Calculs SEPA (Composant_SEPA, service sans écran FEN_infos)', () => {
  it('Donne_Cle_BBAN : la clé de l’IBAN est 98 moins le reste modulo 97', () => {
    expect(donneCleBban(BBAN, 'FR')).toBe('76');
  });

  it('Donne_Cle_BBAN : code pays et BBAN passés en majuscules, caractères autres que A-Z et 0-9 enlevés', () => {
    expect(donneCleBban('9999 9000 0100 0000 0000 115', 'fr')).toBe('76');
  });

  it('Donne_Cle_BBAN : une clé d’un seul chiffre reçoit un 0 devant', () => {
    expect(donneCleBban('60', 'FR')).toBe('08');
  });

  it('BBAN_Vers_RIB : un BBAN de 23 caractères donne banque, guichet, compte et clé', () => {
    expect(bbanVersRib(BBAN)).toEqual({ T4RIBBANQ: '99999', T4RIBGUI: '00001', T4RIBCPTE: '00000000001', T4RIBCLE: '15' });
  });

  it('BBAN_Vers_RIB : un BBAN d’une autre longueur ne donne rien, sauf si bForce', () => {
    expect(bbanVersRib('9999900001')).toBeUndefined();
    expect(bbanVersRib('9999900001', true)).toEqual({ T4RIBBANQ: '99999', T4RIBGUI: '00001', T4RIBCPTE: '', T4RIBCLE: '' });
  });

  it('MAJ_rib : un IBAN français (code pays ~~ "FR") de BBAN à 23 caractères remplit le R.I.B.', () => {
    expect(majRib('FR', BBAN)).toEqual({ T4RIBBANQ: '99999', T4RIBGUI: '00001', T4RIBCPTE: '00000000001', T4RIBCLE: '15' });
    expect(majRib(' fr ', BBAN).T4RIBBANQ).toBe('99999');
  });

  it('MAJ_rib : un autre pays ou un BBAN d’une autre longueur vide le R.I.B.', () => {
    const vide = { T4RIBBANQ: '', T4RIBGUI: '', T4RIBCPTE: '', T4RIBCLE: '' };
    expect(majRib('DE', BBAN)).toEqual(vide);
    expect(majRib('FR', BBAN.slice(0, 22))).toEqual(vide);
  });
});
