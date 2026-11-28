import { Module } from '@nestjs/common';
import { hasDatabase } from '../../core/persistence/database';
import { SysChampsComplementsValeursService } from './application/sys-champs-complements-valeurs.service';
import { SysChampsComplementsValeursRepository } from './application/ports/sys-champs-complements-valeurs.repository';
import { InMemorySysChampsComplementsValeursRepository, PgSysChampsComplementsValeursRepository } from './infrastructure/persistence/sys-champs-complements-valeurs.repository';
import { SysChampsComplementsValeursController } from './presentation/http/sys-champs-complements-valeurs.controller';

/**
 * L17 — Maintenance des données.
 * Écrans d'origine : Fen_TransfertBase, Fen_MAJ, Fen_Modification_Directe.
 */
@Module({
  controllers: [SysChampsComplementsValeursController],
  providers: [
    SysChampsComplementsValeursService,
    {
      provide: SysChampsComplementsValeursRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): SysChampsComplementsValeursRepository => (hasDatabase() ? new PgSysChampsComplementsValeursRepository() : new InMemorySysChampsComplementsValeursRepository()),
    }
  ],
})
export class MaintenanceDesDonneesModule {}
