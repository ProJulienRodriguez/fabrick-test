import { FixedClock } from '../time/clock';
import { JournalEnMemoire } from '../socle/ports-du-socle';
import { InMemoryRepository } from './repository';
import { enTransaction, TransactionEnMemoire } from './unite-de-travail';

interface Ligne {
  ID?: number;
  Libelle?: string;
}

const echec = new Error('échec');

describe('TransactionEnMemoire', () => {
  it('garde toutes les écritures quand le travail réussit et rend son résultat', async () => {
    const entetes = new InMemoryRepository<Ligne>('ID');
    const lignes = new InMemoryRepository<Ligne>('ID');
    const resultat = await new TransactionEnMemoire().executer(async () => {
      await entetes.create({ Libelle: 'en-tête' });
      await lignes.create({ Libelle: 'ligne' });
      return 'fait';
    });
    expect(resultat).toBe('fait');
    expect(await entetes.findAll()).toHaveLength(1);
    expect(await lignes.findAll()).toHaveLength(1);
  });

  it('annule toutes les écritures (création, modification, suppression) si le travail échoue', async () => {
    const depot = new InMemoryRepository<Ligne>('ID');
    await depot.create({ Libelle: 'A' });
    await depot.create({ Libelle: 'B' });
    const erreur = await new TransactionEnMemoire()
      .executer(async () => {
        await depot.update('1', { Libelle: 'A modifié' });
        await depot.remove('2');
        await depot.create({ Libelle: 'C' });
        throw echec;
      })
      .catch((e: unknown) => e);
    expect(erreur).toBe(echec);
    expect(await depot.findAll()).toEqual([
      { ID: 1, Libelle: 'A' },
      { ID: 2, Libelle: 'B' },
    ]);
    // Le compteur d'identifiants est restauré aussi.
    expect(await depot.create({ Libelle: 'C' })).toEqual({ ID: 3, Libelle: 'C' });
  });

  it('annule les entrées du journal en mémoire inscrites pendant la transaction', async () => {
    const journal = new JournalEnMemoire(new FixedClock(new Date('2024-01-01T00:00:00Z')));
    await journal.inscrire({ action: 'avant' });
    await new TransactionEnMemoire()
      .executer(async () => {
        await journal.inscrire({ action: 'pendant' });
        throw echec;
      })
      .catch(() => undefined);
    expect(journal.entrees.map((entree) => entree.action)).toEqual(['avant']);
  });

  it('joint une transaction imbriquée à la transaction englobante', async () => {
    const transaction = new TransactionEnMemoire();
    const depot = new InMemoryRepository<Ligne>('ID');
    await transaction
      .executer(async () => {
        await transaction.executer(async () => depot.create({ Libelle: 'imbriquée' }));
        throw echec;
      })
      .catch(() => undefined);
    expect(await depot.findAll()).toEqual([]);
  });

  it('n’ouvre de contexte que pendant le travail', async () => {
    expect(enTransaction()).toBe(false);
    await new TransactionEnMemoire().executer(async () => expect(enTransaction()).toBe(true));
    expect(enTransaction()).toBe(false);
  });
});
