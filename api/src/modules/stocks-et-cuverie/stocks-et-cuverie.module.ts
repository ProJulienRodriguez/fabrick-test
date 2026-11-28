import { Module } from '@nestjs/common';
import { hasDatabase } from '../../core/persistence/database';
import { SysParamsValeursService } from './application/sys-params-valeurs.service';
import { SysParamsValeursRepository } from './application/ports/sys-params-valeurs.repository';
import { InMemorySysParamsValeursRepository, PgSysParamsValeursRepository } from './infrastructure/persistence/sys-params-valeurs.repository';
import { SysParamsValeursController } from './presentation/http/sys-params-valeurs.controller';

/**
 * L16 — Stocks et cuverie.
 * Écrans d'origine : Fen_Recalcul_Stocks, Fiche_COMPTEURS_ALCOOL, Fiche_CUVES, Fiche_DEPOTS, Fiche_UNITES_STOCKAGES, Table_COMPTEURS_ALCOOL, Table_CUVES, Table_DEPOTS, Table_STOCKS_PRODUITS, Table_UNITES_STOCKAGES.
 */
@Module({
  controllers: [SysParamsValeursController],
  providers: [
    SysParamsValeursService,
    {
      provide: SysParamsValeursRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): SysParamsValeursRepository => (hasDatabase() ? new PgSysParamsValeursRepository() : new InMemorySysParamsValeursRepository()),
    }
  ],
})
export class StocksEtCuverieModule {}
