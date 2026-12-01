import { lireReglagesCoffre } from '../config/env';
import { BusinessError } from '../errors/business-error';
import { TransactionEnMemoire } from '../persistence/unite-de-travail';
import { CoffreEnMemoire, CoffreNonBranche, MESSAGE_COFFRE_NON_BRANCHE, nomDeSecret } from './coffre';

describe('CoffrePort (secrets de service, DEC-21, DEC-42)', () => {
  const nom = nomDeSecret('Famille', 'Clef');

  it('nomme un secret d’après la famille et la clé du paramètre d’origine', () => {
    expect(nom).toBe('Famille/Clef');
  });

  it('la doublure range, remplace et relit un secret ; un secret jamais rangé est absent', async () => {
    const coffre = new CoffreEnMemoire();
    expect(await coffre.lire(nom)).toBeUndefined();
    await coffre.ranger(nom, 'premier');
    await coffre.ranger(nom, 'second');
    expect(await coffre.lire(nom)).toBe('second');
  });

  it('la doublure annule le rangement avec la transaction du cœur', async () => {
    const coffre = new CoffreEnMemoire([[nom, 'avant']]);
    await expect(
      new TransactionEnMemoire().executer(async () => {
        await coffre.ranger(nom, 'après');
        throw new Error('échec');
      }),
    ).rejects.toThrow('échec');
    expect(await coffre.lire(nom)).toBe('avant');
  });

  it('non branché (production sans coffre choisi), rangement et lecture sont refusés en 501', async () => {
    const coffre = new CoffreNonBranche();
    await expect(coffre.ranger()).rejects.toEqual(new BusinessError('not_implemented', MESSAGE_COFFRE_NON_BRANCHE));
    await expect(coffre.lire()).rejects.toBeInstanceOf(BusinessError);
  });

  it('la doublure n’est retenue que si COFFRE_DOUBLURE est activé (inactif par défaut)', () => {
    expect(lireReglagesCoffre({}).doublure).toBe(false);
    expect(lireReglagesCoffre({ COFFRE_DOUBLURE: '0' }).doublure).toBe(false);
    expect(lireReglagesCoffre({ COFFRE_DOUBLURE: '1' }).doublure).toBe(true);
  });
});
