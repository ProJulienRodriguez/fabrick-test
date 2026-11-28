import { Module } from '@nestjs/common';
import { hasDatabase } from '../../core/persistence/database';
import { PartsHistoriqueMvtService } from './application/parts-historique-mvt.service';
import { PartsHistoriqueMvtRepository } from './application/ports/parts-historique-mvt.repository';
import { InMemoryPartsHistoriqueMvtRepository, PgPartsHistoriqueMvtRepository } from './infrastructure/persistence/parts-historique-mvt.repository';
import { PartsHistoriqueMvtController } from './presentation/http/parts-historique-mvt.controller';

/**
 * L11 — Parts sociales.
 * Écrans d'origine : Fen_Parts_Controle_Sur_DR, Fen_Parts_Export_AG, Fiche_PARTS_CODEMVT, Fiche_PARTS_HISTORIQUE_MVT, Fiche_PARTS_LIBELLE_MVT, Fiche_PARTS_TYPES, Table_PARTS_CODEMVT, Table_PARTS_HISTORIQUE_MVT, Table_PARTS_LIBELLE_MVT, Table_PARTS_TYPES.
 */
@Module({
  controllers: [PartsHistoriqueMvtController],
  providers: [
    PartsHistoriqueMvtService,
    {
      provide: PartsHistoriqueMvtRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): PartsHistoriqueMvtRepository => (hasDatabase() ? new PgPartsHistoriqueMvtRepository() : new InMemoryPartsHistoriqueMvtRepository()),
    }
  ],
})
export class PartsSocialesModule {}
