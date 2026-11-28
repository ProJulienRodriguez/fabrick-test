import { Module } from '@nestjs/common';
import { hasDatabase } from '../../core/persistence/database';
import { SysCompteurJDBService } from './application/sys-compteurjdb.service';
import { SysCompteurJDBRepository } from './application/ports/sys-compteurjdb.repository';
import { InMemorySysCompteurJDBRepository, PgSysCompteurJDBRepository } from './infrastructure/persistence/sys-compteurjdb.repository';
import { SysCompteurJDBController } from './presentation/http/sys-compteurjdb.controller';
import { JournalDeBordService } from './application/journal-de-bord.service';
import { JournalDeBordRepository } from './application/ports/journal-de-bord.repository';
import { InMemoryJournalDeBordRepository, PgJournalDeBordRepository } from './infrastructure/persistence/journal-de-bord.repository';
import { JournalDeBordController } from './presentation/http/journal-de-bord.controller';

/**
 * L12 — Utilisateurs et droits.
 * Écrans d'origine : FEN_Verrouiller_MDP, FEN_GestionGroupes, FEN_GestionUtilisateurs, FEN_Superviseur, FEN_Utilisateur.
 */
@Module({
  controllers: [SysCompteurJDBController, JournalDeBordController],
  providers: [
    SysCompteurJDBService,
    {
      provide: SysCompteurJDBRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): SysCompteurJDBRepository => (hasDatabase() ? new PgSysCompteurJDBRepository() : new InMemorySysCompteurJDBRepository()),
    },
    JournalDeBordService,
    {
      provide: JournalDeBordRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): JournalDeBordRepository => (hasDatabase() ? new PgJournalDeBordRepository() : new InMemoryJournalDeBordRepository()),
    }
  ],
})
export class UtilisateursEtDroitsModule {}
