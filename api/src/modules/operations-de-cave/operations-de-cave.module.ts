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

/**
 * L2 — Opérations de cave.
 * Écrans d'origine : Fen_Generation_Operation_Apport_sur_Apport, Fen_Operation_Achat, Fen_Operation_Apport, Fen_Operation_Dilution_Alcoolique, Fen_Operation_Distillation, Fen_Operation_Embouteillage, Fen_Operation_Inventaire, Fen_Operation_Regularisation, Fen_Operation_Relogement_Entree, Fen_Operation_Relogement_Sortie, Fen_Operation_Repasse, Fen_Operation_Vente, Table_OPERATIONS_LIGNES, Table_OPERATIONS_LIGNES_SUPPRIMEES.
 */
@Module({
  controllers: [CompteursAlcoolController, OperationsEntetesController, StocksProduitsController, OperationsLignesController],
  providers: [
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
