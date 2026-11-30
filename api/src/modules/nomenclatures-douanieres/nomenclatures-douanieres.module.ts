import { Module } from '@nestjs/common';
import { hasDatabase } from '../../core/persistence/database';
import { ZcodespostauxService } from './application/zcodespostaux.service';
import { ZcodespostauxRepository } from './application/ports/zcodespostaux.repository';
import { InMemoryZcodespostauxRepository, PgZcodespostauxRepository } from './infrastructure/persistence/zcodespostaux.repository';
import { ZcodespostauxController } from './presentation/http/zcodespostaux.controller';

/**
 * L6 — Nomenclatures douanières.
 * Écrans d'origine : Fiche famille de produit douane, Fiche nomenclature CEE, Fiche Produit douane, Fiche Sous Entrepositaire, Liste des types de droits, Fiche recette douanière, Liste des familles produits douanes, Liste des nomenclatures CEE, Liste des produits douanes, Liste des sous entrepositaires, Liste des types de droits, Liste des recettes douanes.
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
