import { Module } from '@nestjs/common';
import { hasDatabase } from '../../core/persistence/database';
import { CompteursAlcoolService } from './application/compteurs-alcool.service';
import { CompteursAlcoolRepository } from './application/ports/compteurs-alcool.repository';
import { InMemoryCompteursAlcoolRepository, PgCompteursAlcoolRepository } from './infrastructure/persistence/compteurs-alcool.repository';
import { CompteursAlcoolController } from './presentation/http/compteurs-alcool.controller';
import { OperationsEntetesService } from './application/operations-entetes.service';
import { OperationsEntetesRepository } from './application/ports/operations-entetes.repository';
import { InMemoryOperationsEntetesRepository, PgOperationsEntetesRepository } from './infrastructure/persistence/operations-entetes.repository';
import { OperationsEntetesController } from './presentation/http/operations-entetes.controller';
import { StocksProduitsService } from './application/stocks-produits.service';
import { StocksProduitsRepository } from './application/ports/stocks-produits.repository';
import { InMemoryStocksProduitsRepository, PgStocksProduitsRepository } from './infrastructure/persistence/stocks-produits.repository';
import { StocksProduitsController } from './presentation/http/stocks-produits.controller';
import { OperationsLignesService } from './application/operations-lignes.service';
import { OperationsLignesRepository } from './application/ports/operations-lignes.repository';
import { InMemoryOperationsLignesRepository, PgOperationsLignesRepository } from './infrastructure/persistence/operations-lignes.repository';
import { OperationsLignesController } from './presentation/http/operations-lignes.controller';
import { FOURNISSEURS_DU_SOCLE } from '../../core/socle/fournisseurs';
import { SupprimerOperationService } from './application/supprimer-operation.service';
import { MouvementsStockService } from './application/mouvements-stock.service';
import { StockAuPort } from './application/ports/stock-au.port';
import { StockAuSurOperations } from './infrastructure/persistence/stock-au';
import { ValiderOperationService } from './application/valider-operation.service';
import { ActionsOperationsController } from './presentation/http/actions-operations.controller';
import { RecalculerStocksService } from './application/recalculer-stocks.service';
import { ActionsStocksController } from './presentation/http/actions-stocks.controller';

/**
 * L2 — Opérations de cave.
 * Écrans d'origine : Génération des opérations d'apport, Opération d'achat, Opération d'apport, Opération de dilution alcoolique, Opération de distillation, Opération d'embouteillage, Opération de manquant/inventaire, Opération de régularisation, Opération de relogement entrée, Opération de relogement sortie, Opération de repasse, Opération de vente, Historique des opérations, Historique des opérations supprimées.
 */
@Module({
  // ActionsOperationsController d'abord : ses routes POST (controler, valider) passent avant les routes génériques.
  controllers: [ActionsOperationsController, ActionsStocksController, CompteursAlcoolController, OperationsEntetesController, StocksProduitsController, OperationsLignesController],
  providers: [
    // Ports du socle, dont TransactionPort (PostgreSQL si DATABASE_URL est défini, en mémoire sinon) : validation,
    // suppression et numérotation s'écrivent dans la même transaction.
    ...FOURNISSEURS_DU_SOCLE,
    ValiderOperationService,
    SupprimerOperationService,
    MouvementsStockService,
    // Req_Stock_AU pour Recalcule_Stocks ([COM-R108]) : lecture déduite (hypothèse du référent), par les dépôts du module.
    {
      provide: StockAuPort,
      useFactory: (entetes: OperationsEntetesRepository, lignes: OperationsLignesRepository): StockAuPort => new StockAuSurOperations(entetes, lignes),
      inject: [OperationsEntetesRepository, OperationsLignesRepository],
    },
    // Recalcul des stocks à la demande ([COM-R232]) : verrou de STOCKS_PRODUITS (VERROU_STOCKS_PRODUITS) pris par le
    // verrou nommé commun du cœur (VerrouPort de FOURNISSEURS_DU_SOCLE : verrou consultatif PostgreSQL avec base,
    // en mémoire sans base).
    RecalculerStocksService,
    CompteursAlcoolService,
    {
      provide: CompteursAlcoolRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): CompteursAlcoolRepository => (hasDatabase() ? new PgCompteursAlcoolRepository() : new InMemoryCompteursAlcoolRepository()),
    },
    OperationsEntetesService,
    {
      provide: OperationsEntetesRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): OperationsEntetesRepository => (hasDatabase() ? new PgOperationsEntetesRepository() : new InMemoryOperationsEntetesRepository()),
    },
    StocksProduitsService,
    {
      provide: StocksProduitsRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): StocksProduitsRepository => (hasDatabase() ? new PgStocksProduitsRepository() : new InMemoryStocksProduitsRepository()),
    },
    OperationsLignesService,
    {
      provide: OperationsLignesRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): OperationsLignesRepository => (hasDatabase() ? new PgOperationsLignesRepository() : new InMemoryOperationsLignesRepository()),
    }
  ],
})
export class OperationsDeCaveModule {}
