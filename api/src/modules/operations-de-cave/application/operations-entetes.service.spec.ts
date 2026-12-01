import { AutorisationEnMemoire } from '../../../core/securite/autorisation';
import { ParametresEnMemoire } from '../../../core/socle/ports-du-socle';
import { InMemoryOperationsEntetesRepository } from '../infrastructure/persistence/operations-entetes.repository';
import { InMemoryOperationsLignesRepository } from '../infrastructure/persistence/operations-lignes.repository';
import { InMemoryStocksProduitsRepository } from '../infrastructure/persistence/stocks-produits.repository';
import { TransactionEnMemoire } from '../../../core/persistence/unite-de-travail';
import { StockAuEnMemoire } from '../infrastructure/persistence/stock-au';
import { MouvementsStockService } from './mouvements-stock.service';
import { OperationsEntetesService } from './operations-entetes.service';
import { SupprimerOperationService } from './supprimer-operation.service';

describe('OperationsEntetesService', () => {
  it('la liste des opérations renvoie les en-têtes de la base', async () => {
    const entetes = new InMemoryOperationsEntetesRepository();
    await entetes.create({ IDOPERATIONS_ENTETES: 100, NUM_OPERATION: '000000100' });
    const lignes = new InMemoryOperationsLignesRepository();
    const mouvements = new MouvementsStockService(entetes, lignes, new InMemoryStocksProduitsRepository());
    const suppression = new SupprimerOperationService(entetes, lignes, new ParametresEnMemoire(), new AutorisationEnMemoire(), mouvements, new TransactionEnMemoire(), new StockAuEnMemoire());
    const service = new OperationsEntetesService(entetes, suppression);
    expect(await service.list()).toEqual([expect.objectContaining({ NUM_OPERATION: '000000100' })]);
    expect(await service.get('100')).toMatchObject({ IDOPERATIONS_ENTETES: 100 });
  });
});
