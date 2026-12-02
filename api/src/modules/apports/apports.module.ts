import { Module } from '@nestjs/common';
import { hasDatabase } from '../../core/persistence/database';
import { VerrouPort } from '../../core/persistence/verrou';
import { FOURNISSEURS_DU_SOCLE } from '../../core/socle/fournisseurs';
import { VerrouEnregistrementPort } from './application/ports/verrou-enregistrement.port';
import { VerrouEnregistrementParVerrouNomme } from './infrastructure/verrou-enregistrement';
import { AffecterDegreService } from './application/affecter-degre.service';
import { ApportsService } from './application/apports.service';
import { BonificationDegreService } from './application/bonification-degre.service';
import { ApportsRepository } from './application/ports/apports.repository';
import { LiensApportsPort } from './application/ports/liens-apports.port';
import { PreparerCreationApportService } from './application/preparer-creation-apport.service';
import { RepartitionCaveGroupementService } from './application/repartition-cave-groupement.service';
import { SupprimerApportsService } from './application/supprimer-apports.service';
import { ZoneViticoleService } from './application/zone-viticole.service';
import { InMemoryApportsRepository, PgApportsRepository } from './infrastructure/persistence/apports.repository';
import { LiensApportsEnMemoire, LiensApportsSurBase } from './infrastructure/persistence/liens-apports';
import { ApportsController } from './presentation/http/apports.controller';
import { HistoBonificationService } from './application/histo-bonification.service';
import { HistoBonificationRepository } from './application/ports/histo-bonification.repository';
import { InMemoryHistoBonificationRepository, PgHistoBonificationRepository } from './infrastructure/persistence/histo-bonification.repository';
import { HistoBonificationController } from './presentation/http/histo-bonification.controller';

/**
 * L15 — Apports.
 * Écrans d'origine : FENPopup_FiltreApports, Appliquer la bonification de degré, Création d'apports, Mise à jour de la zone viticole sur les apports, Récapitulatif des apports, Modification des degrés, Répartition Cave-groupement, Sélection rapide %1, Fiche apport, Liste des apports.
 */
@Module({
  controllers: [ApportsController, HistoBonificationController],
  providers: [
    ...FOURNISSEURS_DU_SOCLE,
    ApportsService,
    SupprimerApportsService,
    ZoneViticoleService,
    AffecterDegreService,
    BonificationDegreService,
    RepartitionCaveGroupementService,
    PreparerCreationApportService,
    {
      provide: ApportsRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): ApportsRepository => (hasDatabase() ? new PgApportsRepository() : new InMemoryApportsRepository()),
    },
    {
      provide: VerrouEnregistrementPort,
      // Bloque_Enregistrement : verrou nommé du cœur « <TABLE>:<id> », en attendant la convention commune (lead back).
      useFactory: (verrou: VerrouPort): VerrouEnregistrementPort => new VerrouEnregistrementParVerrouNomme(verrou),
      inject: [VerrouPort],
    },
    {
      provide: LiensApportsPort,
      // FACTURES_ENTETES et APPORT_TRANSFERT_REPARTITION lus sur la base ; sans base, aucun lien.
      useFactory: (): LiensApportsPort => (hasDatabase() ? new LiensApportsSurBase() : new LiensApportsEnMemoire()),
    },
    HistoBonificationService,
    {
      provide: HistoBonificationRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): HistoBonificationRepository => (hasDatabase() ? new PgHistoBonificationRepository() : new InMemoryHistoBonificationRepository()),
    }
  ],
})
export class ApportsModule {}
