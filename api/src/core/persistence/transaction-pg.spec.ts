import { BusinessError } from '../errors/business-error';
import { database } from './database';
import { PgRepository } from './pg-repository';
import { MESSAGES_REFUS_BASE } from './refus-base';
import { executant, TransactionSurBase } from './transaction-pg';

jest.mock('./database', () => ({ database: jest.fn() }));

interface Ligne {
  ID?: number;
  Libelle?: string;
}

const requetePool = jest.fn();
const requeteClient = jest.fn();
const liberer = jest.fn();
const client = { query: requeteClient, release: liberer };
(database as jest.Mock).mockReturnValue({ query: requetePool, connect: jest.fn().mockResolvedValue(client) });

const depot = new PgRepository<Ligne>({
  table: 'ESSAI',
  columns: { ID: 'ID', Libelle: 'Libellé' },
  key: { property: 'ID', generated: true },
});

const ordres = (): unknown[] => requeteClient.mock.calls.map(([sql]) => sql);

beforeEach(() => {
  requetePool.mockReset();
  requeteClient.mockReset().mockResolvedValue({ rows: [{ ID: 1, Libelle: 'A' }], rowCount: 1 });
  liberer.mockReset();
});

describe('TransactionSurBase', () => {
  it('fait passer les requêtes des dépôts par la connexion de la transaction, entre BEGIN et COMMIT', async () => {
    const resultat = await new TransactionSurBase().executer(async () => {
      await depot.create({ Libelle: 'A' });
      await depot.remove('1');
      return 'fait';
    });
    expect(resultat).toBe('fait');
    expect(ordres()[0]).toBe('BEGIN');
    expect(ordres()[1]).toEqual(expect.stringContaining('INSERT INTO "ESSAI"'));
    expect(ordres()[2]).toEqual(expect.stringContaining('DELETE FROM "ESSAI"'));
    expect(ordres()[3]).toBe('COMMIT');
    expect(requetePool).not.toHaveBeenCalled();
    expect(liberer).toHaveBeenCalledWith(undefined);
  });

  it('annule (ROLLBACK) et relance l’erreur si le travail échoue', async () => {
    const echec = new Error('échec');
    await expect(
      new TransactionSurBase().executer(async () => {
        await depot.create({ Libelle: 'A' });
        throw echec;
      }),
    ).rejects.toBe(echec);
    expect(ordres()).toContain('ROLLBACK');
    expect(ordres()).not.toContain('COMMIT');
    expect(liberer).toHaveBeenCalledTimes(1);
  });

  it('traduit un refus de la base au COMMIT en erreur de saisie sans détail technique', async () => {
    requeteClient.mockImplementation(async (sql: string) => {
      if (sql === 'COMMIT') throw Object.assign(new Error('violates foreign key constraint "fk"'), { code: '23503' });
      return { rows: [] };
    });
    const erreur = await new TransactionSurBase().executer(async () => undefined).catch((e: unknown) => e);
    expect(erreur).toBeInstanceOf(BusinessError);
    expect((erreur as BusinessError).message).toBe(MESSAGES_REFUS_BASE.lienAbsent);
  });

  it('écarte la connexion du pool si l’annulation elle-même échoue', async () => {
    const coupure = new Error('connexion coupée');
    requeteClient.mockImplementation(async (sql: string) => {
      if (sql === 'ROLLBACK') throw coupure;
      return { rows: [] };
    });
    await new TransactionSurBase().executer(async () => Promise.reject(new Error('échec'))).catch(() => undefined);
    expect(liberer).toHaveBeenCalledWith(coupure);
  });

  it('joint une transaction imbriquée à la transaction englobante (un seul BEGIN, un seul COMMIT)', async () => {
    const transaction = new TransactionSurBase();
    await transaction.executer(async () => transaction.executer(async () => depot.create({ Libelle: 'A' })));
    expect(ordres().filter((sql) => sql === 'BEGIN')).toHaveLength(1);
    expect(ordres().filter((sql) => sql === 'COMMIT')).toHaveLength(1);
  });

  it('utilise les connexions partagées hors transaction', () => {
    expect(executant()).toBe(database());
  });
});
