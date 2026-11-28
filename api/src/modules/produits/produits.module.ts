import { Module } from '@nestjs/common';
import { hasDatabase } from '../../core/persistence/database';
import { ApporttypeProduitZonevitiTypevinService } from './application/apporttype-produit-zoneviti-typevin.service';
import { ApporttypeProduitZonevitiTypevinRepository } from './application/ports/apporttype-produit-zoneviti-typevin.repository';
import { InMemoryApporttypeProduitZonevitiTypevinRepository, PgApporttypeProduitZonevitiTypevinRepository } from './infrastructure/persistence/apporttype-produit-zoneviti-typevin.repository';
import { ApporttypeProduitZonevitiTypevinController } from './presentation/http/apporttype-produit-zoneviti-typevin.controller';

/**
 * L14 — Produits.
 * Écrans d'origine : Fiche_APPORT_FAMILLE, Fiche_APPORT_TYPE, Fiche_FAMILLES_PRODUITS, Fiche_FAMILLES_PRODUITS_PAIEMENT, Fiche_PRODUITS, Fiche_PRODUITS_PAIEMENT, Fiche_TYPEVIN, Fiche_TYPE_ALCOOL, Table_APPORT_FAMILLE, Table_APPORT_TYPE, Table_FAMILLES_PRODUITS, Table_FAMILLES_PRODUITS_PAIEMENT, Table_PRODUITS, Table_PRODUITS_PAIEMENT, Table_TYPEVIN, Table_TYPE_ALCOOL.
 */
@Module({
  controllers: [ApporttypeProduitZonevitiTypevinController],
  providers: [
    ApporttypeProduitZonevitiTypevinService,
    {
      provide: ApporttypeProduitZonevitiTypevinRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): ApporttypeProduitZonevitiTypevinRepository => (hasDatabase() ? new PgApporttypeProduitZonevitiTypevinRepository() : new InMemoryApporttypeProduitZonevitiTypevinRepository()),
    }
  ],
})
export class ProduitsModule {}
