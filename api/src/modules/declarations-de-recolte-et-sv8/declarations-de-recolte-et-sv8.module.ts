import { Module } from '@nestjs/common';
import { hasDatabase } from '../../core/persistence/database';
import { FOURNISSEURS_DU_SOCLE } from '../../core/socle/fournisseurs';
import { AlcoolObtenuService } from './application/alcool-obtenu.service';
import { AlcoolObtenuRepository } from './application/ports/alcool-obtenu.repository';
import { InMemoryAlcoolObtenuRepository, PgAlcoolObtenuRepository } from './infrastructure/persistence/alcool-obtenu.repository';
import { AlcoolObtenuController } from './presentation/http/alcool-obtenu.controller';
import { ApportTransfertRepartitionService } from './application/apport-transfert-repartition.service';
import { ApportTransfertRepartitionRepository } from './application/ports/apport-transfert-repartition.repository';
import { InMemoryApportTransfertRepartitionRepository, PgApportTransfertRepartitionRepository } from './infrastructure/persistence/apport-transfert-repartition.repository';
import { ApportTransfertRepartitionController } from './presentation/http/apport-transfert-repartition.controller';
import { LiaisonsApurementSv8Gateway } from './public';
import { CampagneEnCoursPort } from './application/ports/campagne-en-cours.port';
import { CampagneEnCoursEnMemoire, CampagneEnCoursSurBase } from './infrastructure/persistence/campagne-en-cours.adapter';
import { LectureApurementSv8Service } from './application/lecture-apurement-sv8.service';
import { DonneesApurementSv8Port } from './application/ports/donnees-apurement-sv8.port';
import { DonneesApurementSv8EnMemoire } from './infrastructure/persistence/donnees-apurement-sv8.adapter';

/**
 * L10 — Déclarations de récolte et SV8.
 * Écrans d'origine : Ajustement obtenu, Modification des transferts, Apurement SV8, Fiche déclaration de récolte, Fiche produit SV8, Fiche volume SV8, Déclaration de récolte / SV8, Liste des déclarations de récoltes, Liste des produits SV8, Liste des volumes SV8.
 */
@Module({
  controllers: [AlcoolObtenuController, ApportTransfertRepartitionController],
  providers: [
    ...FOURNISSEURS_DU_SOCLE,
    AlcoolObtenuService,
    {
      provide: AlcoolObtenuRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): AlcoolObtenuRepository => (hasDatabase() ? new PgAlcoolObtenuRepository() : new InMemoryAlcoolObtenuRepository()),
    },
    ApportTransfertRepartitionService,
    {
      provide: ApportTransfertRepartitionRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): ApportTransfertRepartitionRepository => (hasDatabase() ? new PgApportTransfertRepartitionRepository() : new InMemoryApportTransfertRepartitionRepository()),
    },
    LiaisonsApurementSv8Gateway,
    {
      provide: CampagneEnCoursPort,
      // Variables.nCampagneEnCours : SOCIETE sur la base ; sans base, inconnue (enregistrement refusé en 501).
      // Provisoire : remplacé par le port « campagne en cours » du socle quand le lead back l'aura ajouté.
      useFactory: (): CampagneEnCoursPort => (hasDatabase() ? new CampagneEnCoursSurBase() : new CampagneEnCoursEnMemoire(undefined)),
    },
    LectureApurementSv8Service,
    {
      provide: DonneesApurementSv8Port,
      // Apports (L15) et transferts (L1) : aucune surface publique encore ; doublure vide en attendant (CONTRAT.md).
      useFactory: (): DonneesApurementSv8Port => new DonneesApurementSv8EnMemoire(),
    },
  ],
  // Surface publique (public/) : liaisons de l'apurement SV8, pour le lot L1.
  exports: [LiaisonsApurementSv8Gateway],
})
export class DeclarationsDeRecolteEtSv8Module {}
