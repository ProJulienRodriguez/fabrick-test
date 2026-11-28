import { Module } from '@nestjs/common';
import { hasDatabase } from '../../core/persistence/database';
import { ApportsService } from './application/apports.service';
import { ApportsRepository } from './application/ports/apports.repository';
import { InMemoryApportsRepository, PgApportsRepository } from './infrastructure/persistence/apports.repository';
import { ApportsController } from './presentation/http/apports.controller';
import { HistoBonificationService } from './application/histo-bonification.service';
import { HistoBonificationRepository } from './application/ports/histo-bonification.repository';
import { InMemoryHistoBonificationRepository, PgHistoBonificationRepository } from './infrastructure/persistence/histo-bonification.repository';
import { HistoBonificationController } from './presentation/http/histo-bonification.controller';

/**
 * L15 — Apports.
 * Écrans d'origine : FENPopup_FiltreApports, FEN_APPLIQUER_BONIF_DEGRE, FEN_CreationApports, FEN_MAJ_ZONEVITICOLE_APPORTS, FEN_RecapApports, Fen_AFFECTATION_DEGRE, Fen_RepartitionCaveGroupement, Fen_SR_Apports, Fiche_APPORTS, Table_APPORTS.
 */
@Module({
  controllers: [ApportsController, HistoBonificationController],
  providers: [
    ApportsService,
    {
      provide: ApportsRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): ApportsRepository => (hasDatabase() ? new PgApportsRepository() : new InMemoryApportsRepository()),
    },
    HistoBonificationService,
    {
      provide: HistoBonificationRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): HistoBonificationRepository => (hasDatabase() ? new PgHistoBonificationRepository() : new InMemoryHistoBonificationRepository()),
    }
  ],
})
export class ApportsModule {}
