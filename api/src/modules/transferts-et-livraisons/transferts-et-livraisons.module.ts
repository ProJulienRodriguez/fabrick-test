import { Module } from '@nestjs/common';
import { hasDatabase } from '../../core/persistence/database';
import { FOURNISSEURS_DU_SOCLE } from '../../core/socle/fournisseurs';
import { ApportTransfertService } from './application/apport-transfert.service';
import { ApportTransfertRepository } from './application/ports/apport-transfert.repository';
import { ApurementSv8Port, ContexteTransfertPort, ProduitsDisponiblesPort } from './application/ports/contexte-transfert.port';
import { InMemoryApportTransfertRepository, PgApportTransfertRepository } from './infrastructure/persistence/apport-transfert.repository';
import {
  ApurementSv8EnMemoire,
  ApurementSv8SurBase,
  ContexteTransfertEnMemoire,
  ContexteTransfertSurBase,
  ProduitsDisponiblesReconstitues,
  ProduitsDisponiblesSurBase,
} from './infrastructure/persistence/contexte-transfert.adapter';
import { ApportTransfertController } from './presentation/http/apport-transfert.controller';
import { amorcerBons, amorcerTransferts } from './infrastructure/recette/jeu-essai';
import { BonLivraisonService } from './application/bon-livraison.service';
import { BonLivraisonRepository } from './application/ports/bon-livraison.repository';
import { InMemoryBonLivraisonRepository, PgBonLivraisonRepository } from './infrastructure/persistence/bon-livraison.repository';
import { BonLivraisonController } from './presentation/http/bon-livraison.controller';

/**
 * L1 — Transferts et livraisons.
 * Écrans d'origine : test, Fiche bon de livraison, Fiche contrat, Fiche transfert d'apports, Liste des transferts d'apports, Liste des bons de livraison, Liste des contrats.
 */
@Module({
  controllers: [ApportTransfertController, BonLivraisonController],
  providers: [
    ...FOURNISSEURS_DU_SOCLE,
    ApportTransfertService,
    {
      provide: ApportTransfertRepository,
      // Base (database/schema.sql, jeu d'essai database/jeu-essai/transferts-et-livraisons.sql) si DATABASE_URL est
      // défini ; en mémoire sinon, avec les mêmes transferts fictifs (infrastructure/recette/jeu-essai.ts).
      useFactory: async (): Promise<ApportTransfertRepository> =>
        hasDatabase() ? new PgApportTransfertRepository() : amorcerTransferts(new InMemoryApportTransfertRepository()),
    },
    {
      provide: ContexteTransfertPort,
      // OPERATIONS_ENTETES lue sur la base si DATABASE_URL est défini ; en mémoire (aucune opération) sinon.
      useFactory: (): ContexteTransfertPort => (hasDatabase() ? new ContexteTransfertSurBase() : new ContexteTransfertEnMemoire()),
    },
    {
      provide: ProduitsDisponiblesPort,
      // REQ_ProduitsPoidsVolumeDispo reconstituée (décision du registre L1) : sur la base si DATABASE_URL est défini ;
      // en mémoire sinon (aucun apport, transferts du dépôt du lot).
      inject: [ApportTransfertRepository],
      useFactory: (transferts: ApportTransfertRepository): ProduitsDisponiblesPort =>
        hasDatabase() ? new ProduitsDisponiblesSurBase() : new ProduitsDisponiblesReconstitues(() => transferts.findAll()),
    },
    {
      provide: ApurementSv8Port,
      // APPORT_TRANSFERT_REPARTITION lue sur la base si DATABASE_URL est défini ; en mémoire (aucune liaison) sinon.
      useFactory: (): ApurementSv8Port => (hasDatabase() ? new ApurementSv8SurBase() : new ApurementSv8EnMemoire()),
    },
    BonLivraisonService,
    {
      provide: BonLivraisonRepository,
      // Base (database/schema.sql, jeu d'essai database/jeu-essai/transferts-et-livraisons.sql) si DATABASE_URL est
      // défini ; en mémoire sinon, avec les mêmes bons fictifs (infrastructure/recette/jeu-essai.ts).
      useFactory: async (): Promise<BonLivraisonRepository> =>
        hasDatabase() ? new PgBonLivraisonRepository() : amorcerBons(new InMemoryBonLivraisonRepository()),
    }
  ],
})
export class TransfertsEtLivraisonsModule {}
