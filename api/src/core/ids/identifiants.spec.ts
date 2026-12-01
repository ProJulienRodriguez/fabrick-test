import { IdentifiantsAleatoires, IdentifiantsSequentiels } from './identifiants';

describe('identifiants injectés', () => {
  it('IdentifiantsAleatoires : UUID v4 et jetons de 256 bits, tous distincts', () => {
    const ids = new IdentifiantsAleatoires();
    expect(ids.nouveau()).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
    const jeton = ids.jeton();
    expect(Buffer.from(jeton, 'base64url')).toHaveLength(32);
    expect(ids.jeton()).not.toBe(jeton);
  });

  it('IdentifiantsSequentiels : suite prévisible pour les tests', () => {
    const ids = new IdentifiantsSequentiels();
    expect([ids.nouveau(), ids.jeton(), ids.nouveau()]).toEqual(['id-1', 'jeton-2', 'id-3']);
  });
});
