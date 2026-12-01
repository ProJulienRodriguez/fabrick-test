import { BusinessError } from '../errors/business-error';
import { MESSAGES_REFUS_BASE, messageStructureAbsente, refusDeLaBase, sqlState } from './refus-base';

function erreurBase(code: string, extra: Record<string, unknown> = {}): Error {
  return Object.assign(new Error('insert into "PAYS" violates constraint "uq_PAYS_Libelle"'), { code, ...extra });
}

describe('refusDeLaBase', () => {
  it('traduit une contrainte en erreur de saisie, sans détail technique', () => {
    const erreur = refusDeLaBase(erreurBase('23505')) as BusinessError;
    expect(erreur).toBeInstanceOf(BusinessError);
    expect(erreur.category).toBe('invalid');
    expect(erreur.message).toBe(MESSAGES_REFUS_BASE.doublon);
    expect(erreur.message).not.toMatch(/PAYS|constraint|insert/);
  });

  it('nomme la rubrique obligatoire manquante', () => {
    expect((refusDeLaBase(erreurBase('23502', { column: 'Libelle' })) as Error).message).toBe(
      'Valeur obligatoire non renseignée : Libelle.',
    );
  });

  it('distingue un lien absent (écriture) d’un élément encore utilisé (suppression)', () => {
    expect((refusDeLaBase(erreurBase('23503')) as Error).message).toBe(MESSAGES_REFUS_BASE.lienAbsent);
    expect((refusDeLaBase(erreurBase('23503'), 'suppression') as Error).message).toBe(MESSAGES_REFUS_BASE.lienUtilise);
  });

  it('traduit une donnée invalide (classe 22)', () => {
    expect((refusDeLaBase(erreurBase('22001')) as Error).message).toBe(MESSAGES_REFUS_BASE.tropLongue);
    expect((refusDeLaBase(erreurBase('22P02')) as Error).message).toBe(MESSAGES_REFUS_BASE.invalide);
  });

  it('traduit une table ou une colonne absente en erreur explicite (501), sans requête', () => {
    const table = refusDeLaBase(erreurBase('42P01'), 'ecriture', 'Utilisateur') as BusinessError;
    expect(table).toBeInstanceOf(BusinessError);
    expect(table.category).toBe('not_implemented');
    expect(table.message).toBe(messageStructureAbsente('Utilisateur'));
    expect(table.message).not.toMatch(/insert|constraint/);
    expect((refusDeLaBase(erreurBase('42703')) as BusinessError).message).toBe(messageStructureAbsente());
  });

  it('laisse passer une erreur qui n’est pas un refus de la base', () => {
    const panne = erreurBase('08006');
    expect(refusDeLaBase(panne)).toBe(panne);
    const autre = new Error('autre');
    expect(refusDeLaBase(autre)).toBe(autre);
    expect(sqlState(null)).toBeUndefined();
  });
});
