import { Module } from '@nestjs/common';
import { hasDatabase } from '../../core/persistence/database';
import { FOURNISSEURS_DU_SOCLE } from '../../core/socle/fournisseurs';
import { ApporttypeProduitZonevitiTypevinService } from './application/apporttype-produit-zoneviti-typevin.service';
import { ApporttypeProduitZonevitiTypevinRepository } from './application/ports/apporttype-produit-zoneviti-typevin.repository';
import { ProduitsLusPort } from './application/ports/produits-lus.port';
import { InMemoryApporttypeProduitZonevitiTypevinRepository, PgApporttypeProduitZonevitiTypevinRepository } from './infrastructure/persistence/apporttype-produit-zoneviti-typevin.repository';
import { ProduitsLusEnMemoire, ProduitsLusSurBase } from './infrastructure/persistence/produits-lus.adapter';
import { ApporttypeProduitZonevitiTypevinController } from './presentation/http/apporttype-produit-zoneviti-typevin.controller';

/**
 * L14 — Produits.
 * Écrans d'origine : Fiche Famille d'apport, Fiche type d'apport, Fiche Famille de produit, Fiche famille produit de paiement, Fiche produit, Fiche produit de paiement, Fiche type de vin, Liste des types d'alcool, Liste des familles d'apport, Liste des types d'apport, Liste des familles produits, Liste des familles de produits de paiement, Liste des produits, Liste des produits de paiement, Liste des types de vin, Liste des types d'alcool.
 */
@Module({
  controllers: [ApporttypeProduitZonevitiTypevinController],
  providers: [
    // Ports du socle, dont TransactionPort (PostgreSQL si DATABASE_URL est défini, en mémoire sinon).
    ...FOURNISSEURS_DU_SOCLE,
    ApporttypeProduitZonevitiTypevinService,
    {
      provide: ApporttypeProduitZonevitiTypevinRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): ApporttypeProduitZonevitiTypevinRepository => (hasDatabase() ? new PgApporttypeProduitZonevitiTypevinRepository() : new InMemoryApporttypeProduitZonevitiTypevinRepository()),
    },
    {
      provide: ProduitsLusPort,
      // PRODUITS et PRODUITS_DOUANES lus sur la base (DEC-04) si DATABASE_URL est défini ; aucun produit en mémoire sinon.
      useFactory: (): ProduitsLusPort => (hasDatabase() ? new ProduitsLusSurBase() : new ProduitsLusEnMemoire()),
    },
  ],
})
export class ProduitsModule {}
