import { Module } from '@nestjs/common';
import { hasDatabase } from '../../core/persistence/database';
import { FOURNISSEURS_DU_SOCLE } from '../../core/socle/fournisseurs';
import { BanquesService } from './application/banques.service';
import { FacturationService } from './application/facturation.service';
import { BanquesRepository } from './application/ports/banques.repository';
import { PrefacturesLecturePort } from './application/ports/prefactures-lecture.port';
import { TYPES_PREFACTURE, TYPES_PREFACTURE_D_ORIGINE } from './application/types-prefacture';
import { InMemoryBanquesRepository, PgBanquesRepository } from './infrastructure/persistence/banques.repository';
import { PrefacturesLectureEnMemoire, PrefacturesLectureSurBase } from './infrastructure/persistence/prefactures-lecture.adapter';
import { BanquesController } from './presentation/http/banques.controller';
import { FacturationController } from './presentation/http/facturation.controller';
import { FacturesEntetesService } from './application/factures-entetes.service';
import { FacturesEntetesRepository } from './application/ports/factures-entetes.repository';
import { InMemoryFacturesEntetesRepository, PgFacturesEntetesRepository } from './infrastructure/persistence/factures-entetes.repository';
import { FacturesEntetesController } from './presentation/http/factures-entetes.controller';
import { AmorcageJeuEssaiFacturation, JEU_ESSAI_EN_MEMOIRE } from './infrastructure/recette/amorcage-jeu-essai';

/**
 * L8 — Facturation et règlements.
 * Écrans d'origine : Génération des préfactures, Fiche banques, Fiche Collecte, Fiche extractions comptables, Fiche mode de règlement, Fiche préfacture, Fiche racine comptable, Fiche taux de TVA, Fiche virement, Collecte, Liste des banques, Liste des collectes, Liste des extractions comptables, Liste des modes de règlement, Liste des préfactures, Liste des racines comptables, Liste des taux de TVA, Liste des virements.
 */
@Module({
  // FacturationController avant FacturesEntetesController : ses routes fixes (/generer…) passent avant « :id ».
  controllers: [BanquesController, FacturationController, FacturesEntetesController],
  providers: [
    ...FOURNISSEURS_DU_SOCLE,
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
    },
    FacturationService,
    {
      provide: PrefacturesLecturePort,
      // Lectures des préfactures (tables d'autres lots) sur la base ; sans base, aucune préfacture.
      useFactory: (): PrefacturesLecturePort => (hasDatabase() ? new PrefacturesLectureSurBase() : new PrefacturesLectureEnMemoire()),
    },
    // Valeurs de nTypeFacture_* : 1, 2, 3 d'après l'origine, 4 par hypothèse (types-prefacture.ts).
    { provide: TYPES_PREFACTURE, useValue: TYPES_PREFACTURE_D_ORIGINE },
    {
      // Jeu d'essai amorcé au démarrage sans base seulement (recette avec l'API en mémoire) ; avec une base, c'est
      // database/jeu-essai/facturation-et-reglements.sql qui est chargé.
      provide: JEU_ESSAI_EN_MEMOIRE,
      useFactory: (): boolean => !hasDatabase(),
    },
    AmorcageJeuEssaiFacturation,
  ],
})
export class FacturationEtReglementsModule {}
