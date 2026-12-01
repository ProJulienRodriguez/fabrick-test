import { database } from '../persistence/database';
import { TransactionSurBase } from '../persistence/transaction-pg';
import { MESSAGE_COMPTEURS_ABSENTS, NumerotationSurBase } from './ports-du-socle';

jest.mock('../persistence/database', () => ({ database: jest.fn() }));

const requetePool = jest.fn();
const requeteClient = jest.fn();
const liberer = jest.fn();
(database as jest.Mock).mockReturnValue({ query: requetePool, connect: jest.fn().mockResolvedValue({ query: requeteClient, release: liberer }) });

const ordres = (): string[] => requeteClient.mock.calls.map(([sql]) => String(sql));

/** COMPTEURS simulée : une ligne (IDCOMPTEURS 100) dont COMPTEUR_OPERATION vaut `valeur`. */
function compteurs(valeur: number | undefined): void {
  let courant = valeur ?? 0;
  requeteClient.mockImplementation(async (sql: string) => {
    if (sql.startsWith('SELECT')) return { rows: valeur === undefined ? [] : [{ IDCOMPTEURS: 100 }] };
    if (sql.startsWith('UPDATE')) {
      courant += 1;
      return { rows: [{ numero: String(courant) }] };
    }
    return { rows: [] };
  });
}

beforeEach(() => {
  requetePool.mockReset();
  requeteClient.mockReset();
  liberer.mockReset();
});

describe('Genere_Num_Operation sur la base (NumerotationSurBase)', () => {
  it('lit la première ligne de COMPTEURS en la bloquant, incrémente, enregistre et rend le numéro après incrément', async () => {
    compteurs(106);
    const numero = await new NumerotationSurBase(new TransactionSurBase()).suivant('COMPTEUR_OPERATION');
    expect(numero).toBe('107');
    expect(ordres()).toEqual([
      'BEGIN',
      expect.stringMatching(/^SELECT "IDCOMPTEURS" FROM "COMPTEURS" ORDER BY "IDCOMPTEURS" LIMIT 1 FOR UPDATE$/),
      expect.stringContaining('UPDATE "COMPTEURS" SET "COMPTEUR_OPERATION" = COALESCE("COMPTEUR_OPERATION", 0) + 1'),
      'COMMIT',
    ]);
    expect(requeteClient).toHaveBeenCalledWith(expect.stringContaining('UPDATE'), [100]);
    expect(requetePool).not.toHaveBeenCalled();
  });

  it('deux numéros successifs sont distincts et croissants', async () => {
    compteurs(106);
    const numerotation = new NumerotationSurBase(new TransactionSurBase());
    expect([await numerotation.suivant('COMPTEUR_OPERATION'), await numerotation.suivant('COMPTEUR_OPERATION')]).toEqual(['107', '108']);
  });

  it('se joint à la transaction du cœur en cours : un seul BEGIN, verrou tenu jusqu’à la validation commune', async () => {
    compteurs(1);
    const transaction = new TransactionSurBase();
    await transaction.executer(() => new NumerotationSurBase(transaction).suivant('COMPTEUR_OPERATION'));
    expect(ordres().filter((sql) => sql === 'BEGIN')).toHaveLength(1);
    expect(ordres()[ordres().length - 1]).toBe('COMMIT');
  });

  it('sans ligne dans COMPTEURS : refus 404 et annulation, rien n’est écrit', async () => {
    compteurs(undefined);
    await expect(new NumerotationSurBase(new TransactionSurBase()).suivant('COMPTEUR_OPERATION')).rejects.toMatchObject({
      category: 'not_found',
      message: MESSAGE_COMPTEURS_ABSENTS,
    });
    expect(ordres()).toContain('ROLLBACK');
    expect(ordres().some((sql) => sql.startsWith('UPDATE'))).toBe(false);
  });

  it('refuse un nom de compteur qui n’est pas une rubrique de COMPTEURS, sans requête', async () => {
    await expect(new NumerotationSurBase(new TransactionSurBase()).suivant('COMPTEUR_INCONNU"')).rejects.toThrow('Compteur inconnu');
    expect(requeteClient).not.toHaveBeenCalled();
  });
});
