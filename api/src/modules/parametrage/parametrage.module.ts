import { Module } from '@nestjs/common';
import { hasDatabase } from '../../core/persistence/database';
import { SysChampsComplementsDefinitionService } from './application/sys-champs-complements-definition.service';
import { SysChampsComplementsDefinitionRepository } from './application/ports/sys-champs-complements-definition.repository';
import { InMemorySysChampsComplementsDefinitionRepository, PgSysChampsComplementsDefinitionRepository } from './infrastructure/persistence/sys-champs-complements-definition.repository';
import { SysChampsComplementsDefinitionController } from './presentation/http/sys-champs-complements-definition.controller';
import { CampagnesService } from './application/campagnes.service';
import { CampagnesRepository } from './application/ports/campagnes.repository';
import { InMemoryCampagnesRepository, PgCampagnesRepository } from './infrastructure/persistence/campagnes.repository';
import { CampagnesController } from './presentation/http/campagnes.controller';

/**
 * L4 — Paramétrage.
 * Écrans d'origine : Fen_SMTPMDP, Fiche_CAMPAGNES, Fiche_SOCIETE, Table_CAMPAGNES, Fen_Complements, Fen_Liste_Complements, Fen_Liste_Complements_Libre, FEN_ListeJournalDeBord, Fiche_JournalDeBord, Fen_Parametrage.
 */
@Module({
  controllers: [SysChampsComplementsDefinitionController, CampagnesController],
  providers: [
    SysChampsComplementsDefinitionService,
    {
      provide: SysChampsComplementsDefinitionRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): SysChampsComplementsDefinitionRepository => (hasDatabase() ? new PgSysChampsComplementsDefinitionRepository() : new InMemorySysChampsComplementsDefinitionRepository()),
    },
    CampagnesService,
    {
      provide: CampagnesRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): CampagnesRepository => (hasDatabase() ? new PgCampagnesRepository() : new InMemoryCampagnesRepository()),
    }
  ],
})
export class ParametrageModule {}
