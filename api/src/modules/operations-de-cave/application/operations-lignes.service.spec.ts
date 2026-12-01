import { InMemoryCompteursAlcoolRepository } from '../infrastructure/persistence/compteurs-alcool.repository';
import { InMemoryOperationsLignesRepository } from '../infrastructure/persistence/operations-lignes.repository';
import { InMemoryStocksProduitsRepository } from '../infrastructure/persistence/stocks-produits.repository';
import { CompteursAlcoolService } from './compteurs-alcool.service';
import { OperationsLignesService } from './operations-lignes.service';
import { StocksProduitsService } from './stocks-produits.service';

describe('Listes du lot (Historique des opérations, stocks, compteurs)', () => {
  it('Historique des opérations : la liste renvoie les lignes de la base', async () => {
    const depot = new InMemoryOperationsLignesRepository();
    await depot.create({ IDOPERATIONS_LIGNES: 100, IDOPERATIONS_ENTETES: 100, LIBELLE_PRODUIT: 'Eau-de-vie test' });
    await depot.create({ IDOPERATIONS_LIGNES: 101, IDOPERATIONS_ENTETES: 100, LIBELLE_PRODUIT: 'Vin test' });
    const service = new OperationsLignesService(depot);
    expect((await service.list()).map((l) => l.IDOPERATIONS_LIGNES)).toEqual([100, 101]);
    await expect(service.get('999')).rejects.toMatchObject({ category: 'not_found' });
  });

  it('les stocks et les compteurs alcooliques sont listés tels qu’en base', async () => {
    const stocks = new InMemoryStocksProduitsRepository();
    await stocks.create({ IDSTOCKS_PRODUITS: 100, QTE: 12 });
    const compteurs = new InMemoryCompteursAlcoolRepository();
    await compteurs.create({ IDCOMPTEURS_ALCOOL: 100, NUM_COMPTEUR: 'C1' });
    expect(await new StocksProduitsService(stocks).list()).toEqual([expect.objectContaining({ QTE: 12 })]);
    expect(await new CompteursAlcoolService(compteurs).list()).toEqual([expect.objectContaining({ NUM_COMPTEUR: 'C1' })]);
  });
});
