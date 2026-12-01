import { database } from './database';
import { TestFiltreEnMemoire, TestFiltreSansBase, TestFiltreSurBase } from './test-filtre';
import { TransactionSurBase } from './transaction-pg';

jest.mock('./database', () => ({ database: jest.fn() }));

const requetePool = jest.fn();
const requeteClient = jest.fn();
const client = { query: requeteClient, release: jest.fn() };
(database as jest.Mock).mockReturnValue({ query: requetePool, connect: jest.fn().mockResolvedValue(client) });

const condition = { sql: '"VILLE" = $1', valeurs: ['valeur'] };
const refusDeColonne = Object.assign(new Error('column "X" does not exist'), { code: '42703' });

/** Réponses : la table existe si `tableConnue`, la requête de test échoue avec `echec` s'il est donné. */
function base(requete: jest.Mock, tableConnue: boolean, echec?: Error): void {
  requete.mockReset().mockImplementation(async (sql: string) => {
    if (sql.includes('information_schema.tables')) return { rows: [], rowCount: tableConnue ? 1 : 0 };
    if (sql.startsWith('SELECT 1 FROM "') && echec) throw echec;
    return { rows: [], rowCount: 0 };
  });
}

const ordres = (requete: jest.Mock): unknown[] => requete.mock.calls.map(([sql]) => sql);

describe('TestFiltreSurBase', () => {
  it('accepte une condition que la base analyse sans erreur, valeurs passées en paramètres', async () => {
    base(requetePool, true);
    expect(await new TestFiltreSurBase().accepte('APPORTEURS', condition)).toBe(true);
    expect(requetePool).toHaveBeenLastCalledWith('SELECT 1 FROM "APPORTEURS" WHERE ("VILLE" = $1) LIMIT 0', ['valeur']);
  });

  it('refuse une condition vide sans interroger la base (filtre SQL vide)', async () => {
    base(requetePool, true);
    expect(await new TestFiltreSurBase().accepte('APPORTEURS', undefined)).toBe(false);
    expect(await new TestFiltreSurBase().accepte('APPORTEURS', { sql: ' ', valeurs: [] })).toBe(false);
    expect(requetePool).not.toHaveBeenCalled();
  });

  it('refuse une table inconnue de la base, sans requête de test', async () => {
    base(requetePool, false);
    expect(await new TestFiltreSurBase().accepte('INCONNUE', condition)).toBe(false);
    expect(ordres(requetePool)).toHaveLength(1);
  });

  it('refuse une condition que la base rejette (exception)', async () => {
    base(requetePool, true, refusDeColonne);
    expect(await new TestFiltreSurBase().accepte('APPORTEURS', condition)).toBe(false);
  });

  it('relance une erreur qui ne vient pas de la base (connexion)', async () => {
    const coupure = new Error('connexion coupée');
    base(requetePool, true, coupure);
    await expect(new TestFiltreSurBase().accepte('APPORTEURS', condition)).rejects.toBe(coupure);
  });

  it('double les guillemets d’un nom de table', async () => {
    base(requetePool, true);
    await new TestFiltreSurBase().accepte('A"B', condition);
    expect(requetePool).toHaveBeenLastCalledWith('SELECT 1 FROM "A""B" WHERE ("VILLE" = $1) LIMIT 0', ['valeur']);
  });

  it('dans une transaction, un refus revient au point de reprise sans annuler la transaction', async () => {
    base(requeteClient, true, refusDeColonne);
    const resultat = await new TransactionSurBase().executer(() => new TestFiltreSurBase().accepte('APPORTEURS', condition));
    expect(resultat).toBe(false);
    const sql = ordres(requeteClient);
    expect(sql).toContain('SAVEPOINT test_filtre');
    expect(sql).toContain('ROLLBACK TO SAVEPOINT test_filtre');
    expect(sql.at(-1)).toBe('COMMIT');
  });

  it('dans une transaction, une condition acceptée libère le point de reprise', async () => {
    base(requeteClient, true);
    await new TransactionSurBase().executer(() => new TestFiltreSurBase().accepte('APPORTEURS', condition));
    expect(ordres(requeteClient)).toContain('RELEASE SAVEPOINT test_filtre');
  });
});

describe('TestFiltreSansBase et TestFiltreEnMemoire', () => {
  it('sans base, accepte toute condition non vide et refuse une condition vide', async () => {
    expect(await new TestFiltreSansBase().accepte('APPORTEURS', condition)).toBe(true);
    expect(await new TestFiltreSansBase().accepte('APPORTEURS', undefined)).toBe(false);
  });

  it('la doublure rend la réponse fixée, refuse une condition vide et relève les appels', async () => {
    const doublure = new TestFiltreEnMemoire(false);
    expect(await doublure.accepte('APPORTEURS', condition)).toBe(false);
    doublure.reponse = true;
    expect(await doublure.accepte('APPORTEURS', condition)).toBe(true);
    expect(await doublure.accepte('APPORTEURS', undefined)).toBe(false);
    expect(doublure.appels).toHaveLength(3);
  });
});
