import { Module } from '@nestjs/common';
import { hasDatabase } from '../../core/persistence/database';
import { BanquesService } from './application/banques.service';
import { BanquesRepository } from './application/ports/banques.repository';
import { InMemoryBanquesRepository, PgBanquesRepository } from './infrastructure/persistence/banques.repository';
import { BanquesController } from './presentation/http/banques.controller';
import { FacturesEntetesService } from './application/factures-entetes.service';
import { FacturesEntetesRepository } from './application/ports/factures-entetes.repository';
import { InMemoryFacturesEntetesRepository, PgFacturesEntetesRepository } from './infrastructure/persistence/factures-entetes.repository';
import { FacturesEntetesController } from './presentation/http/factures-entetes.controller';

/**
 * L8 — Facturation et règlements.
 * Écrans d'origine : Fen_Generation_Prefactures, Fiche_BANQUES, Fiche_BASE_PAIEMENT_COLLECTE, Fiche_EXPORTS_COMPTABLES, Fiche_MODE_REGLEMENT, Fiche_PREFACTURES_ENTETES, Fiche_RACINE_COMPTABLE, Fiche_TVA_TAUX, Fiche_VIREMENTS, TABLE_BASE_PAIEMENT_COLLECTE_SAISIE_MASSE, Table_BANQUES, Table_BASE_PAIEMENT_COLLECTE, Table_EXPORTS_COMPTABLES, Table_MODE_REGLEMENT, Table_PREFACTURES_ENTETES, Table_RACINE_COMPTABLE, Table_TVA_TAUX, Table_VIREMENTS.
 */
@Module({
  controllers: [BanquesController, FacturesEntetesController],
  providers: [
    BanquesService,
    {
      provide: BanquesRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): BanquesRepository => (hasDatabase() ? new PgBanquesRepository() : new InMemoryBanquesRepository()),
    },
    FacturesEntetesService,
    {
      provide: FacturesEntetesRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): FacturesEntetesRepository => (hasDatabase() ? new PgFacturesEntetesRepository() : new InMemoryFacturesEntetesRepository()),
    }
  ],
})
export class FacturationEtReglementsModule {}
