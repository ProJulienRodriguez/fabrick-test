import { BusinessError } from '../../../core/errors/business-error';
import { TransactionEnMemoire } from '../../../core/persistence/unite-de-travail';
import { AutorisationEnMemoire } from '../../../core/securite/autorisation';
import { ParametresEnMemoire } from '../../../core/socle/ports-du-socle';
import { MESSAGE_BLOCAGE } from '../domain/rules/concurrence-operation';
import { MESSAGE_SUPPRESSION_STOCKS_ECHOUEE, type LigneStockAu } from '../domain/rules/recalcul-stocks';
import { QUESTION_COMPTEURS, questionIrreversible, questionSuppression } from '../domain/rules/suppression-operation';
import { TYPE_OPERATION as T } from '../domain/rules/types-operation';
import { InMemoryOperationsEntetesRepository } from '../infrastructure/persistence/operations-entetes.repository';
import { InMemoryOperationsLignesRepository } from '../infrastructure/persistence/operations-lignes.repository';
import { StockAuEnMemoire, StockAuSurOperations } from '../infrastructure/persistence/stock-au';
import { InMemoryStocksProduitsRepository } from '../infrastructure/persistence/stocks-produits.repository';
import type { StockAuPort } from './ports/stock-au.port';
import { MouvementsStockService } from './mouvements-stock.service';
import { OperationsEntetesService } from './operations-entetes.service';
import { SupprimerOperationService } from './supprimer-operation.service';

const TOUT_CONFIRME = { motDePasse: 'mdp-niveau-3', confirmeCompteurs: true, confirme: true, confirmeIrreversible: true };

interface Options {
  depot?: string;
  lignes?: InMemoryOperationsLignesRepository;
  stocks?: InMemoryStocksProduitsRepository;
  stockAu?: StockAuPort;
}

async function monter(options: Options = {}) {
  const entetes = new InMemoryOperationsEntetesRepository();
  const lignes = options.lignes ?? new InMemoryOperationsLignesRepository();
  const stocks = options.stocks ?? new InMemoryStocksProduitsRepository();
  const parametres = new ParametresEnMemoire([['Dossier[Options]', 'DRMDEPOTAAAAMM', options.depot ?? '202502']]);
  const autorisation = new AutorisationEnMemoire([['mdp-niveau-3', 3], ['mdp-niveau-4', 4]]);
  const transaction = new TransactionEnMemoire();
  const mouvements = new MouvementsStockService(entetes, lignes, stocks);
  const service = new SupprimerOperationService(entetes, lignes, parametres, autorisation, mouvements, transaction, options.stockAu ?? new StockAuSurOperations(entetes, lignes));
  const achat = await entetes.create({
    IDOPERATIONS_ENTETES: 100, NUM_OPERATION: '000000100', AAAAMM: '202503', DATE_MVT: '2025-03-14T10:00:00',
    IDTYPE_OPERATION: T.Achat, IDSITES_DISTILLERIES: 1, IDSOUS_ENTREPOSITAIRES: 1,
  });
  await lignes.create({ IDOPERATIONS_LIGNES: 100, IDOPERATIONS_ENTETES: 100, IDPRODUITS: 1, PRODUIT_ENTREE: true, QTE_ENTREE: 10, QTE_ALCOOL_ENTREE: 4, QTE_PIQUETTE_ENTREE: 1 });
  await stocks.create({ IDSTOCKS_PRODUITS: 100, IDPRODUITS: 1, IDSITES_DISTILLERIES: 1, IDSOUS_ENTREPOSITAIRES: 1, QTE: 50, QTE_ALCOOL: 20, QTE_PIQUETTE: 3 });
  return { entetes, lignes, stocks, service, achat, transaction };
}

/** Lignes dont la suppression échoue (refus de la base traduit par le cœur, ou ligne déjà supprimée ailleurs). */
class LignesEnEchec extends InMemoryOperationsLignesRepository {
  constructor(private readonly echec: 'refus' | 'disparue') {
    super();
  }

  async remove(id: string): Promise<boolean> {
    if (this.echec === 'refus') throw new BusinessError('invalid', 'Enregistrement refusé par la base.');
    await super.remove(id);
    return false;
  }
}

/** Stocks dont HSupprimeTout échoue : refus d'écriture traduit par le cœur. */
class StocksEnEchec extends InMemoryStocksProduitsRepository {
  async remove(): Promise<boolean> {
    throw new BusinessError('invalid', 'Enregistrement refusé par la base.');
  }
}

const STOCK_AU: LigneStockAu[] = [
  { IDPRODUITS: 1, IDSITES_DISTILLERIES: 1, IDSOUS_ENTREPOSITAIRES: 1, QTE: 70, QTE_PIQUETTE: 2, QTE_ALCOOL_PUISSANCE: 28 },
  { IDPRODUITS: 2, IDSITES_DISTILLERIES: 1, IDSOUS_ENTREPOSITAIRES: 1, QTE: 5, QTE_PIQUETTE: 0, QTE_ALCOOL_PUISSANCE: '2' },
];

async function enInventaire(entetes: InMemoryOperationsEntetesRepository) {
  await entetes.update('100', { IDTYPE_OPERATION: T.Inventaire });
}

describe('SupprimerOperationService (Historique des opérations › Supprimer)', () => {
  it('[COM-R6] sans mot de passe, la demande d’autorisation revient à l’interface', async () => {
    const { service } = await monter();
    await expect(service.supprimer('100', {}, false)).rejects.toMatchObject({ category: 'conflict', code: 'autorisation_requise', message: 'Mot de passe :' });
  });

  it('[COM-R6] mot de passe d’un niveau insuffisant refusé', async () => {
    const { service } = await monter();
    await expect(service.supprimer('100', { ...TOUT_CONFIRME, motDePasse: 'mdp-niveau-4' }, false)).rejects.toMatchObject({ message: 'Accès protégé niveau 3 refusé.' });
  });

  it('[COM-R107] opération introuvable : 404', async () => {
    const { service } = await monter();
    await expect(service.supprimer('999', TOUT_CONFIRME, false)).rejects.toMatchObject({ category: 'not_found' });
  });

  it('[COM-R107] DRM du mois déposée : suppression interdite, rien n’est supprimé', async () => {
    const { service, entetes } = await monter({ depot: '202503' });
    await expect(service.supprimer('100', TOUT_CONFIRME, false)).rejects.toMatchObject({
      message: "Le dépôt de la DRM du mois de mars 2025 a déjà été validé.\nSuppression de l'opération N° 000000100 interdite",
    });
    expect(await entetes.findOne('100')).toBeDefined();
  });

  it('[COM-R107] deux confirmations d’origine avant la suppression', async () => {
    const { service } = await monter();
    await expect(service.supprimer('100', { motDePasse: 'mdp-niveau-3' }, false)).rejects.toMatchObject({ message: questionSuppression('000000100') });
    await expect(service.supprimer('100', { motDePasse: 'mdp-niveau-3', confirme: true }, false)).rejects.toMatchObject({ message: questionIrreversible('000000100') });
  });

  it('[COM-R107] distillation : confirmation sur les compteurs alcooliques', async () => {
    const { service, entetes } = await monter();
    await entetes.update('100', { IDTYPE_OPERATION: T.Distillation });
    await expect(service.supprimer('100', { motDePasse: 'mdp-niveau-3' }, false)).rejects.toMatchObject({ message: QUESTION_COMPTEURS });
  });

  it('[COM-R107] achat supprimé : lignes et en-tête supprimés, stock diminué des quantités entrées', async () => {
    const { service, entetes, lignes, stocks } = await monter();
    await service.supprimer('100', TOUT_CONFIRME, false);
    expect(await entetes.findAll()).toEqual([]);
    expect(await lignes.findAll()).toEqual([]);
    expect(await stocks.findOne('100')).toMatchObject({ QTE: 40, QTE_ALCOOL: 16, QTE_PIQUETTE: 2 });
  });

  it('[COM-R107] échec d’écriture : « Suppression d’opération » et le motif, une transaction annulée n’écrit rien', async () => {
    const { service, entetes, lignes, stocks } = await monter({ lignes: new LignesEnEchec('refus') });
    await expect(service.supprimer('100', TOUT_CONFIRME, false)).rejects.toMatchObject({
      category: 'invalid',
      message: "Suppression d'opération\nEnregistrement refusé par la base.",
    });
    expect(await entetes.findOne('100')).toBeDefined();
    expect(await lignes.findAll()).toHaveLength(1);
    expect(await stocks.findOne('100')).toMatchObject({ QTE: 50, QTE_ALCOOL: 20, QTE_PIQUETTE: 3 });
  });

  it('[COM-R9] [COM-R10] ligne déjà supprimée sur un autre poste : conflit avec le message de ZErreurBlocage, rien n’est écrit', async () => {
    const { service, entetes, stocks } = await monter({ lignes: new LignesEnEchec('disparue') });
    await expect(service.supprimer('100', TOUT_CONFIRME, false)).rejects.toMatchObject({ category: 'conflict', message: MESSAGE_BLOCAGE });
    expect(await entetes.findOne('100')).toBeDefined();
    expect(await stocks.findOne('100')).toMatchObject({ QTE: 50 });
  });

  it('[COM-R107] inventaire postérieur du produit : pas de mouvement de stock', async () => {
    const { service, entetes, lignes, stocks } = await monter();
    await entetes.create({ IDOPERATIONS_ENTETES: 101, IDTYPE_OPERATION: T.Inventaire, IDSITES_DISTILLERIES: 1, IDSOUS_ENTREPOSITAIRES: 1, DATE_MVT: '2025-04-01T10:00:00', AAAAMM: '202504' });
    await lignes.create({ IDOPERATIONS_LIGNES: 101, IDOPERATIONS_ENTETES: 101, IDPRODUITS: 1 });
    await service.supprimer('100', TOUT_CONFIRME, false);
    expect(await stocks.findOne('100')).toMatchObject({ QTE: 50 });
  });

  it('[COM-R108] suppression d’un inventaire : les stocks sont recalculés d’après Req_Stock_AU', async () => {
    const stockAu = new StockAuEnMemoire(STOCK_AU);
    const { service, entetes, lignes, stocks } = await monter({ stockAu });
    await enInventaire(entetes);
    await service.supprimer('100', TOUT_CONFIRME, false);
    expect(await entetes.findAll()).toEqual([]);
    expect(await lignes.findAll()).toEqual([]);
    expect(await stocks.findAll()).toEqual([
      expect.objectContaining({ IDPRODUITS: 1, IDSITES_DISTILLERIES: 1, IDSOUS_ENTREPOSITAIRES: 1, QTE: 70, QTE_PIQUETTE: 2, QTE_ALCOOL: 28 }),
      expect.objectContaining({ IDPRODUITS: 2, IDSITES_DISTILLERIES: 1, IDSOUS_ENTREPOSITAIRES: 1, QTE: 5, QTE_PIQUETTE: 0, QTE_ALCOOL: 2 }),
    ]);
    expect(await stocks.findOne('100')).toBeUndefined();
    expect(stockAu.dates).toEqual([undefined]);
  });

  it('[COM-R108] HSupprimeTout(STOCKS_PRODUITS) en échec : message d’origine, rien n’est supprimé', async () => {
    const { service, entetes, lignes } = await monter({ stockAu: new StockAuEnMemoire(STOCK_AU), stocks: new StocksEnEchec() });
    await enInventaire(entetes);
    await expect(service.supprimer('100', TOUT_CONFIRME, false)).rejects.toMatchObject({
      category: 'invalid',
      message: `${MESSAGE_SUPPRESSION_STOCKS_ECHOUEE}\nEnregistrement refusé par la base.`,
    });
    expect(await entetes.findOne('100')).toBeDefined();
    expect(await lignes.findAll()).toHaveLength(1);
  });

  it('[COM-R108] erreur de lecture des requêtes ignorée sans message : l’inventaire est supprimé, les stocks ne bougent pas', async () => {
    const enPanne: StockAuPort = { lire: () => Promise.reject(new Error('requête en échec')) };
    const { service, entetes, lignes, stocks } = await monter({ stockAu: enPanne });
    await enInventaire(entetes);
    await expect(service.supprimer('100', TOUT_CONFIRME, false)).resolves.toBeUndefined();
    expect(await entetes.findAll()).toEqual([]);
    expect(await lignes.findAll()).toEqual([]);
    expect(await stocks.findOne('100')).toMatchObject({ QTE: 50, QTE_ALCOOL: 20, QTE_PIQUETTE: 3 });
  });

  it('[COM-R108] inventaire sans ligne : supprimé sans recalcul, stocks inchangés', async () => {
    const { service, entetes, stocks } = await monter();
    await entetes.create({ IDOPERATIONS_ENTETES: 101, NUM_OPERATION: '000000101', AAAAMM: '202503', DATE_MVT: '2025-03-20T10:00:00', IDTYPE_OPERATION: T.Inventaire, IDSITES_DISTILLERIES: 1, IDSOUS_ENTREPOSITAIRES: 1 });
    await service.supprimer('101', TOUT_CONFIRME, false);
    // bRecalcul_Stock n'est posé que dans la boucle des lignes (procedures-3.md l. 776-777) : il reste faux.
    expect(await entetes.findOne('101')).toBeUndefined();
    expect(await stocks.findOne('100')).toMatchObject({ QTE: 50 });
  });

  it('une suppression s’exécute dans une seule transaction du cœur', async () => {
    const { service, transaction } = await monter();
    const executer = jest.spyOn(transaction, 'executer');
    await service.supprimer('100', TOUT_CONFIRME, false);
    expect(executer).toHaveBeenCalledTimes(1);
  });

  it('[COM-R6] la suppression d’opération du service des en-têtes demande le mot de passe', async () => {
    const { service, entetes } = await monter();
    await expect(new OperationsEntetesService(entetes, service).supprimerOperation('100', {})).rejects.toMatchObject({ code: 'autorisation_requise' });
  });
});
