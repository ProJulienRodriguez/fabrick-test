import { Module } from '@nestjs/common';
import { hasDatabase } from '../../core/persistence/database';
import { ZcodespostauxService } from './application/zcodespostaux.service';
import { ZcodespostauxRepository } from './application/ports/zcodespostaux.repository';
import { InMemoryZcodespostauxRepository, PgZcodespostauxRepository } from './infrastructure/persistence/zcodespostaux.repository';
import { ZcodespostauxController } from './presentation/http/zcodespostaux.controller';

/**
 * L6 — Nomenclatures douanières.
 * Écrans d'origine : Fiche_FAMILLES_PRODUITS_DOUANES, Fiche_NOMENCLATURE_CEE, Fiche_PRODUITS_DOUANES, Fiche_SOUS_ENTREPOSITAIRES, Fiche_Types_Droits, Fiche_VITI_RECETTES_DOUANES, Table_FAMILLES_PRODUITS_DOUANES, Table_NOMENCLATURE_CEE, Table_PRODUITS_DOUANES, Table_SOUS_ENTREPOSITAIRES, Table_TYPES_DROITS, Table_VITI_RECETTES_DOUANES.
 */
@Module({
  controllers: [ZcodespostauxController],
  providers: [
    ZcodespostauxService,
    {
      provide: ZcodespostauxRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): ZcodespostauxRepository => (hasDatabase() ? new PgZcodespostauxRepository() : new InMemoryZcodespostauxRepository()),
    }
  ],
})
export class NomenclaturesDouanieresModule {}
