import { InMemoryBanquesRepository } from '../persistence/banques.repository';
import { AmorcageJeuEssaiFacturation } from './amorcage-jeu-essai';

describe("Jeu d'essai en mémoire du lot facturation-et-reglements", () => {
  it('amorce les banques fictives quand il est actif', async () => {
    const depot = new InMemoryBanquesRepository();
    await new AmorcageJeuEssaiFacturation(true, depot).onApplicationBootstrap();
    const ids = (await depot.findAll()).map((b) => b.IDBANQUES);
    expect(ids.slice(0, 2)).toEqual([100, 101]);
    // [FR-R53] : au moins 1 000 comptes pour que la question « longue » puisse se vérifier.
    expect(ids.length).toBeGreaterThanOrEqual(1000);
  });

  it("n'amorce rien quand il est inactif (API sur base)", async () => {
    const depot = new InMemoryBanquesRepository();
    await new AmorcageJeuEssaiFacturation(false, depot).onApplicationBootstrap();
    expect(await depot.findAll()).toEqual([]);
  });

  it('ne modifie pas une ligne déjà présente', async () => {
    const depot = new InMemoryBanquesRepository();
    await depot.create({ IDBANQUES: 100, T4RIBNOMBANQ: 'Déjà là' });
    await new AmorcageJeuEssaiFacturation(true, depot).onApplicationBootstrap();
    expect((await depot.findOne('100'))?.T4RIBNOMBANQ).toBe('Déjà là');
  });
});
