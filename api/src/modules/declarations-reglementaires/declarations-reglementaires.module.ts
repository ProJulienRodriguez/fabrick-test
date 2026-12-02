import { Module, type Provider } from '@nestjs/common';
import { ParametresPort } from '../../core/socle/ports-du-socle';
import { ParametreDepotDrmSansBase } from './infrastructure/recette/parametre-depot-drm-sans-base';
import { AmorcageJeuEssaiDeclarationsReglementaires, JEU_ESSAI_EN_MEMOIRE } from './infrastructure/recette/amorcage-jeu-essai';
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
import { FOURNISSEURS_DU_SOCLE, parametresSansOuAvecBase } from '../../core/socle/fournisseurs';
import { DepotDrmService } from './application/depot-drm.service';
import { ReferentielsLusPort } from './application/ports/referentiels-lus.port';
import { ReferentielsLusEnMemoire, ReferentielsLusSurBase } from './infrastructure/persistence/referentiels-lus.adapter';
import { GenerationDrmService } from './application/generation-drm.service';
import { ActualisationOperationsDrmPort, CompteursMensuelsDrmPort, LecturesDrmPort, StockAuDrmPort } from './application/ports/donnees-drm.port';
import {
  ActualisationOperationsDrmEnMemoire,
  ActualisationOperationsDrmNonBranchee,
  CompteursMensuelsDrmSurBase,
  CompteursMensuelsDrmSurDepot,
  LecturesDrmEnMemoire,
  LecturesDrmSurBase,
  StockAuDrmEnMemoire,
  StockAuDrmNonBranche,
} from './infrastructure/persistence/donnees-drm.adapter';

/** Fournisseur Nest du jeton `jeton` ? */
function estFournisseurDe(fournisseur: Provider, jeton: unknown): boolean {
  return typeof fournisseur === 'object' && 'provide' in fournisseur && fournisseur.provide === jeton;
}

/** Port « paramètres » du socle (base, doublure de recette ou non branché), une instance pour le module. */
let parametresSocle: ParametresPort | undefined;
function parametresDuSocle(): ParametresPort {
  parametresSocle ??= parametresSansOuAvecBase();
  return parametresSocle;
}

/** Sans base : opérations en mémoire (aucune), partagées par les lectures et le stock au. */
const lecturesEnMemoire = new LecturesDrmEnMemoire();

/**
 * L3 — Déclarations réglementaires.
 * Écrans d'origine : Edition de la DRM, Validation du dépôt de la DRM, Compilation annuelle des expéditions d'alcool FranceAgrimer, États FranceAgriMer, Etats France Agrimer, DTI +.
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
    },
    DepotDrmService,
    {
      provide: ReferentielsLusPort,
      // SITES_DISTILLERIES et APPORT_TYPE lus sur la base (DEC-04) ; sans base, aucun site ni type d'apport connu.
      useFactory: (): ReferentielsLusPort => (hasDatabase() ? new ReferentielsLusSurBase() : new ReferentielsLusEnMemoire()),
    },
    GenerationDrmService,
    // Génération de la DRM : lectures sur la base (DEC-04) ; stock au et actualisation des opérations en attente de la
    // surface public/ d'operations-de-cave (501 avec base) ; sans base, doublures en mémoire sans donnée.
    { provide: LecturesDrmPort, useFactory: (): LecturesDrmPort => (hasDatabase() ? new LecturesDrmSurBase() : lecturesEnMemoire) },
    { provide: StockAuDrmPort, useFactory: (): StockAuDrmPort => (hasDatabase() ? new StockAuDrmNonBranche() : new StockAuDrmEnMemoire(lecturesEnMemoire)) },
    {
      provide: ActualisationOperationsDrmPort,
      useFactory: (): ActualisationOperationsDrmPort => (hasDatabase() ? new ActualisationOperationsDrmNonBranchee() : new ActualisationOperationsDrmEnMemoire()),
    },
    {
      provide: CompteursMensuelsDrmPort,
      inject: [DrmCompteursAlcoolMensuelRepository],
      useFactory: (depot: DrmCompteursAlcoolMensuelRepository): CompteursMensuelsDrmPort =>
        hasDatabase() ? new CompteursMensuelsDrmSurBase() : new CompteursMensuelsDrmSurDepot(depot),
    },
    // Ports du socle : paramètres (DRMDEPOTAAAAMM, TypeApport), autorisation de niveau ([COM-R6]), horloge.
    ...FOURNISSEURS_DU_SOCLE.filter((fournisseur) => !estFournisseurDe(fournisseur, ParametresPort)),
    {
      // Paramètres du socle ; sans base (API en mémoire), DRMDEPOTAAAAMM tenu en mémoire avec la valeur du jeu d'essai.
      provide: ParametresPort,
      useFactory: (): ParametresPort => (hasDatabase() ? parametresDuSocle() : new ParametreDepotDrmSansBase(parametresDuSocle())),
    },
    // Jeu d'essai des états FranceAgriMer amorcé en mémoire sans base (avec une base : jeu-essai/declarations-reglementaires.sql).
    { provide: JEU_ESSAI_EN_MEMOIRE, useFactory: (): boolean => !hasDatabase() },
    AmorcageJeuEssaiDeclarationsReglementaires,
  ],
})
export class DeclarationsReglementairesModule {}
