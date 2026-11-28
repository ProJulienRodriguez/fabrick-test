import { Module } from '@nestjs/common';
import { hasDatabase } from '../../core/persistence/database';
import { EtatFragrimerEnteteService } from './application/etat-fragrimer-entete.service';
import { EtatFragrimerEnteteRepository } from './application/ports/etat-fragrimer-entete.repository';
import { InMemoryEtatFragrimerEnteteRepository, PgEtatFragrimerEnteteRepository } from './infrastructure/persistence/etat-fragrimer-entete.repository';
import { EtatFragrimerEnteteController } from './presentation/http/etat-fragrimer-entete.controller';
import { EtatFragrimerDetailService } from './application/etat-fragrimer-detail.service';
import { EtatFragrimerDetailRepository } from './application/ports/etat-fragrimer-detail.repository';
import { InMemoryEtatFragrimerDetailRepository, PgEtatFragrimerDetailRepository } from './infrastructure/persistence/etat-fragrimer-detail.repository';
import { EtatFragrimerDetailController } from './presentation/http/etat-fragrimer-detail.controller';
import { EtatFragrimerProduitsService } from './application/etat-fragrimer-produits.service';
import { EtatFragrimerProduitsRepository } from './application/ports/etat-fragrimer-produits.repository';
import { InMemoryEtatFragrimerProduitsRepository, PgEtatFragrimerProduitsRepository } from './infrastructure/persistence/etat-fragrimer-produits.repository';
import { EtatFragrimerProduitsController } from './presentation/http/etat-fragrimer-produits.controller';
import { EtatFragrimerApporteursService } from './application/etat-fragrimer-apporteurs.service';
import { EtatFragrimerApporteursRepository } from './application/ports/etat-fragrimer-apporteurs.repository';
import { InMemoryEtatFragrimerApporteursRepository, PgEtatFragrimerApporteursRepository } from './infrastructure/persistence/etat-fragrimer-apporteurs.repository';
import { EtatFragrimerApporteursController } from './presentation/http/etat-fragrimer-apporteurs.controller';
import { EtatFragrimerApportsService } from './application/etat-fragrimer-apports.service';
import { EtatFragrimerApportsRepository } from './application/ports/etat-fragrimer-apports.repository';
import { InMemoryEtatFragrimerApportsRepository, PgEtatFragrimerApportsRepository } from './infrastructure/persistence/etat-fragrimer-apports.repository';
import { EtatFragrimerApportsController } from './presentation/http/etat-fragrimer-apports.controller';
import { DrmCompteursAlcoolMensuelService } from './application/drm-compteurs-alcool-mensuel.service';
import { DrmCompteursAlcoolMensuelRepository } from './application/ports/drm-compteurs-alcool-mensuel.repository';
import { InMemoryDrmCompteursAlcoolMensuelRepository, PgDrmCompteursAlcoolMensuelRepository } from './infrastructure/persistence/drm-compteurs-alcool-mensuel.repository';
import { DrmCompteursAlcoolMensuelController } from './presentation/http/drm-compteurs-alcool-mensuel.controller';

/**
 * L3 — Déclarations réglementaires.
 * Écrans d'origine : FEN_DRM_Edition, Fen_DRMDepot, Fen_Export_Sorties, Fiche_ETAT_FRAGRIMER_ENTETE, Table_ETAT_FRAGRIMER_ENTETE, ComposantDTI.Fen_Principale.
 */
@Module({
  controllers: [EtatFragrimerEnteteController, EtatFragrimerDetailController, EtatFragrimerProduitsController, EtatFragrimerApporteursController, EtatFragrimerApportsController, DrmCompteursAlcoolMensuelController],
  providers: [
    EtatFragrimerEnteteService,
    {
      provide: EtatFragrimerEnteteRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): EtatFragrimerEnteteRepository => (hasDatabase() ? new PgEtatFragrimerEnteteRepository() : new InMemoryEtatFragrimerEnteteRepository()),
    },
    EtatFragrimerDetailService,
    {
      provide: EtatFragrimerDetailRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): EtatFragrimerDetailRepository => (hasDatabase() ? new PgEtatFragrimerDetailRepository() : new InMemoryEtatFragrimerDetailRepository()),
    },
    EtatFragrimerProduitsService,
    {
      provide: EtatFragrimerProduitsRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): EtatFragrimerProduitsRepository => (hasDatabase() ? new PgEtatFragrimerProduitsRepository() : new InMemoryEtatFragrimerProduitsRepository()),
    },
    EtatFragrimerApporteursService,
    {
      provide: EtatFragrimerApporteursRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): EtatFragrimerApporteursRepository => (hasDatabase() ? new PgEtatFragrimerApporteursRepository() : new InMemoryEtatFragrimerApporteursRepository()),
    },
    EtatFragrimerApportsService,
    {
      provide: EtatFragrimerApportsRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): EtatFragrimerApportsRepository => (hasDatabase() ? new PgEtatFragrimerApportsRepository() : new InMemoryEtatFragrimerApportsRepository()),
    },
    DrmCompteursAlcoolMensuelService,
    {
      provide: DrmCompteursAlcoolMensuelRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): DrmCompteursAlcoolMensuelRepository => (hasDatabase() ? new PgDrmCompteursAlcoolMensuelRepository() : new InMemoryDrmCompteursAlcoolMensuelRepository()),
    }
  ],
})
export class DeclarationsReglementairesModule {}
