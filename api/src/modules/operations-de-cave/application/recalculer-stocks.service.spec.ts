import { BusinessError } from '../../../core/errors/business-error';
import { TransactionEnMemoire } from '../../../core/persistence/unite-de-travail';
import { VerrouEnMemoire } from '../../../core/persistence/verrou';
import { FixedClock } from '../../../core/time/clock';
import { MESSAGE_SUPPRESSION_STOCKS_ECHOUEE, type LigneStockAu } from '../domain/rules/recalcul-stocks';
import { MESSAGE_RECALCUL_TERMINE, MESSAGE_STOCKS_EN_COURS } from '../domain/rules/recalcul-stocks-demande';
import { TYPE_OPERATION as T } from '../domain/rules/types-operation';
import { InMemoryOperationsEntetesRepository } from '../infrastructure/persistence/operations-entetes.repository';
import { InMemoryOperationsLignesRepository } from '../infrastructure/persistence/operations-lignes.repository';
import { StockAuEnMemoire, StockAuSurOperations } from '../infrastructure/persistence/stock-au';
import { InMemoryStocksProduitsRepository } from '../infrastructure/persistence/stocks-produits.repository';
import { MouvementsStockService } from './mouvements-stock.service';
import type { StockAuPort } from './ports/stock-au.port';
import { RecalculerStocksService, VERROU_STOCKS_PRODUITS } from './recalculer-stocks.service';

class StocksEnEchec extends InMemoryStocksProduitsRepository {
  async remove(): Promise<boolean> {
    throw new BusinessError('invalid', 'Enregistrement refusé par la base.');
  }
}

const STOCK_AU: LigneStockAu[] = [{ IDPRODUITS: 1, IDSITES_DISTILLERIES: 1, IDSOUS_ENTREPOSITAIRES: 1, QTE: 70, QTE_PIQUETTE: 2, QTE_ALCOOL_PUISSANCE: 28 }];
const AUJOURDHUI = new Date(2025, 2, 20, 15, 0, 0);

async function monter(options: { stockAu?: StockAuPort; stocks?: InMemoryStocksProduitsRepository; verrou?: VerrouEnMemoire } = {}) {
  const entetes = new InMemoryOperationsEntetesRepository();
  const lignes = new InMemoryOperationsLignesRepository();
  const stocks = options.stocks ?? new InMemoryStocksProduitsRepository();
  await stocks.create({ IDSTOCKS_PRODUITS: 100, IDPRODUITS: 1, IDSITES_DISTILLERIES: 1, IDSOUS_ENTREPOSITAIRES: 1, QTE: 50, QTE_ALCOOL: 20, QTE_PIQUETTE: 3 });
  const stockAu = options.stockAu ?? new StockAuEnMemoire(STOCK_AU);
  const verrou = options.verrou ?? new VerrouEnMemoire();
  const service = new RecalculerStocksService(
    new MouvementsStockService(entetes, lignes, stocks), stockAu, verrou, new TransactionEnMemoire(), new FixedClock(AUJOURDHUI),
  );
  return { service, entetes, lignes, stocks, stockAu, verrou };
}

const STOCK_INITIAL = { QTE: 50, QTE_ALCOOL: 20, QTE_PIQUETTE: 3 };

describe('RecalculerStocksService (Recalcul des stocks, POST /api/stocks_produits/recalculer)', () => {
  it('[COM-R232] sans confirmation : question d’origine avec la date du jour, rien n’est recalculé', async () => {
    const { service, stocks, stockAu } = await monter();
    await expect(service.recalculer({})).rejects.toMatchObject({
      category: 'conflict',
      code: 'confirmation_requise',
      message: 'Confirmez-vous le recalcul des stocks au : 20/03/2025 00:00:00',
    });
    expect(await stocks.findOne('100')).toMatchObject(STOCK_INITIAL);
    expect((stockAu as StockAuEnMemoire).dates).toEqual([]);
  });

  it('[COM-R232] date demandée : la question la reprend', async () => {
    const { service } = await monter();
    await expect(service.recalculer({ dateHeure: '2025-03-14T10:30:00' })).rejects.toMatchObject({
      message: 'Confirmez-vous le recalcul des stocks au : 14/03/2025 10:30:00',
    });
  });

  it('[COM-R232] confirmé : STOCKS_PRODUITS est reconstruit d’après Req_Stock_AU, puis « Opération de recalcul terminée »', async () => {
    const { service, stocks, stockAu } = await monter();
    await expect(service.recalculer({ confirme: true })).resolves.toEqual({ message: MESSAGE_RECALCUL_TERMINE });
    expect(await stocks.findOne('100')).toBeUndefined();
    expect(await stocks.findAll()).toEqual([expect.objectContaining({ IDPRODUITS: 1, QTE: 70, QTE_PIQUETTE: 2, QTE_ALCOOL: 28 })]);
    expect((stockAu as StockAuEnMemoire).dates).toEqual(['2025-03-20T00:00:00']);
  });

  it('[COM-R232] date demandée : requêtes sans borne haute (dDateHeure non affecté)', async () => {
    const stockAu = new StockAuEnMemoire(STOCK_AU);
    const { service } = await monter({ stockAu });
    await service.recalculer({ dateHeure: '2025-03-14T10:30:00', confirme: true });
    expect(stockAu.dates).toEqual([undefined]);
  });

  it('[COM-R232] sur les opérations enregistrées : dernier inventaire plus mouvements jusqu’à la date du recalcul', async () => {
    const entetes = new InMemoryOperationsEntetesRepository();
    const lignes = new InMemoryOperationsLignesRepository();
    const stocks = new InMemoryStocksProduitsRepository();
    await entetes.create({ IDOPERATIONS_ENTETES: 100, IDTYPE_OPERATION: T.Inventaire, IDSITES_DISTILLERIES: 1, IDSOUS_ENTREPOSITAIRES: 1, DATE_MVT: '2025-03-01T08:00:00' });
    await lignes.create({ IDOPERATIONS_LIGNES: 100, IDOPERATIONS_ENTETES: 100, IDPRODUITS: 1, QTE_CONSTATEE: 40, QTE_ALCOOL_CONSTATEE: 16, QTE_PIQUETTE_CONSTATEE: 0 });
    await entetes.create({ IDOPERATIONS_ENTETES: 101, IDTYPE_OPERATION: T.Achat, IDSITES_DISTILLERIES: 1, IDSOUS_ENTREPOSITAIRES: 1, DATE_MVT: '2025-03-10T08:00:00' });
    await lignes.create({ IDOPERATIONS_LIGNES: 101, IDOPERATIONS_ENTETES: 101, IDPRODUITS: 1, PRODUIT_ENTREE: true, QTE_ENTREE: 10, QTE_ALCOOL_ENTREE: 4, QTE_PIQUETTE_ENTREE: 1 });
    // Achat du jour même, après 00:00:00 : hors borne de gDate (déduction : partie heure vide).
    await entetes.create({ IDOPERATIONS_ENTETES: 102, IDTYPE_OPERATION: T.Achat, IDSITES_DISTILLERIES: 1, IDSOUS_ENTREPOSITAIRES: 1, DATE_MVT: '2025-03-20T09:00:00' });
    await lignes.create({ IDOPERATIONS_LIGNES: 102, IDOPERATIONS_ENTETES: 102, IDPRODUITS: 1, PRODUIT_ENTREE: true, QTE_ENTREE: 5, QTE_ALCOOL_ENTREE: 2, QTE_PIQUETTE_ENTREE: 0 });
    const service = new RecalculerStocksService(
      new MouvementsStockService(entetes, lignes, stocks), new StockAuSurOperations(entetes, lignes), new VerrouEnMemoire(), new TransactionEnMemoire(), new FixedClock(AUJOURDHUI),
    );
    await service.recalculer({ confirme: true });
    expect(await stocks.findAll()).toEqual([expect.objectContaining({ IDPRODUITS: 1, QTE: 50, QTE_ALCOOL: 20, QTE_PIQUETTE: 1 })]);
  });

  it('[COM-R108] HSupprimeTout(STOCKS_PRODUITS) en échec : message d’origine, verrou libéré', async () => {
    const verrou = new VerrouEnMemoire();
    const { service } = await monter({ stocks: new StocksEnEchec(), verrou });
    await expect(service.recalculer({ confirme: true })).rejects.toMatchObject({
      category: 'invalid',
      message: `${MESSAGE_SUPPRESSION_STOCKS_ECHOUEE}\nEnregistrement refusé par la base.`,
    });
    expect(verrou.estTenu(VERROU_STOCKS_PRODUITS)).toBe(false);
    expect(await verrou.prendre(VERROU_STOCKS_PRODUITS)).toBe(true);
  });

  it('erreur de lecture des requêtes ignorée sans message : stocks inchangés, « Opération de recalcul terminée »', async () => {
    const enPanne: StockAuPort = { lire: () => Promise.reject(new Error('requête en échec')) };
    const { service, stocks } = await monter({ stockAu: enPanne });
    await expect(service.recalculer({ confirme: true })).resolves.toEqual({ message: MESSAGE_RECALCUL_TERMINE });
    expect(await stocks.findOne('100')).toMatchObject(STOCK_INITIAL);
  });

  it('stocks verrouillés par un autre traitement : 409 « Un autre poste est en cours de traitement sur les stocks, opération abandonnée », rien n’est écrit', async () => {
    const verrou = new VerrouEnMemoire();
    await verrou.prendre(VERROU_STOCKS_PRODUITS);
    const { service, stocks } = await monter({ verrou });
    await expect(service.recalculer({ confirme: true })).rejects.toMatchObject({ category: 'conflict', message: MESSAGE_STOCKS_EN_COURS });
    expect(await stocks.findOne('100')).toMatchObject(STOCK_INITIAL);
    // Le verrou de l'autre traitement n'est pas libéré par le refus.
    expect(verrou.estTenu(VERROU_STOCKS_PRODUITS)).toBe(true);
  });
});
