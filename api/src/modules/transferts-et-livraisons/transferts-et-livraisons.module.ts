import { Module } from '@nestjs/common';
import { hasDatabase } from '../../core/persistence/database';
import { ApportTransfertService } from './application/apport-transfert.service';
import { ApportTransfertRepository } from './application/ports/apport-transfert.repository';
import { InMemoryApportTransfertRepository, PgApportTransfertRepository } from './infrastructure/persistence/apport-transfert.repository';
import { ApportTransfertController } from './presentation/http/apport-transfert.controller';
import { BonLivraisonService } from './application/bon-livraison.service';
import { BonLivraisonRepository } from './application/ports/bon-livraison.repository';
import { InMemoryBonLivraisonRepository, PgBonLivraisonRepository } from './infrastructure/persistence/bon-livraison.repository';
import { BonLivraisonController } from './presentation/http/bon-livraison.controller';

/**
 * L1 — Transferts et livraisons.
 * Écrans d'origine : Fen_test, Fiche_BON_LIVRAISON, Fiche_CONTRAT, Fiche_apport_transfert, Table_APPORT_TRANSFERT, Table_BON_LIVRAISON, Table_CONTRAT.
 */
@Module({
  controllers: [ApportTransfertController, BonLivraisonController],
  providers: [
    ApportTransfertService,
    {
      provide: ApportTransfertRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): ApportTransfertRepository => (hasDatabase() ? new PgApportTransfertRepository() : new InMemoryApportTransfertRepository()),
    },
    BonLivraisonService,
    {
      provide: BonLivraisonRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): BonLivraisonRepository => (hasDatabase() ? new PgBonLivraisonRepository() : new InMemoryBonLivraisonRepository()),
    }
  ],
})
export class TransfertsEtLivraisonsModule {}
