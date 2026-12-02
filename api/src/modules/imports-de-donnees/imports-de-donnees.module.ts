import { Module } from '@nestjs/common';
import { hasDatabase } from '../../core/persistence/database';
import { SitesDistilleriesService } from './application/sites-distilleries.service';
import { SitesDistilleriesRepository } from './application/ports/sites-distilleries.repository';
import { InMemorySitesDistilleriesRepository, PgSitesDistilleriesRepository } from './infrastructure/persistence/sites-distilleries.repository';
import { SitesDistilleriesController } from './presentation/http/sites-distilleries.controller';
import { PartsTypesService } from './application/parts-types.service';
import { PartsTypesRepository } from './application/ports/parts-types.repository';
import { InMemoryPartsTypesRepository, PgPartsTypesRepository } from './infrastructure/persistence/parts-types.repository';
import { PartsTypesController } from './presentation/http/parts-types.controller';
import { PartsCodemvtService } from './application/parts-codemvt.service';
import { PartsCodemvtRepository } from './application/ports/parts-codemvt.repository';
import { InMemoryPartsCodemvtRepository, PgPartsCodemvtRepository } from './infrastructure/persistence/parts-codemvt.repository';
import { PartsCodemvtController } from './presentation/http/parts-codemvt.controller';
import { PartsLibelleMvtService } from './application/parts-libelle-mvt.service';
import { PartsLibelleMvtRepository } from './application/ports/parts-libelle-mvt.repository';
import { InMemoryPartsLibelleMvtRepository, PgPartsLibelleMvtRepository } from './infrastructure/persistence/parts-libelle-mvt.repository';
import { PartsLibelleMvtController } from './presentation/http/parts-libelle-mvt.controller';
import { VitiCommunesService } from './application/viti-communes.service';
import { VitiCommunesRepository } from './application/ports/viti-communes.repository';
import { InMemoryVitiCommunesRepository, PgVitiCommunesRepository } from './infrastructure/persistence/viti-communes.repository';
import { VitiCommunesController } from './presentation/http/viti-communes.controller';
import { VitiServicesService } from './application/viti-services.service';
import { VitiServicesRepository } from './application/ports/viti-services.repository';
import { InMemoryVitiServicesRepository, PgVitiServicesRepository } from './infrastructure/persistence/viti-services.repository';
import { VitiServicesController } from './presentation/http/viti-services.controller';
import { VitiRecettesDouanesService } from './application/viti-recettes-douanes.service';
import { VitiRecettesDouanesRepository } from './application/ports/viti-recettes-douanes.repository';
import { InMemoryVitiRecettesDouanesRepository, PgVitiRecettesDouanesRepository } from './infrastructure/persistence/viti-recettes-douanes.repository';
import { VitiRecettesDouanesController } from './presentation/http/viti-recettes-douanes.controller';
import { TransporteursService } from './application/transporteurs.service';
import { TransporteursRepository } from './application/ports/transporteurs.repository';
import { InMemoryTransporteursRepository, PgTransporteursRepository } from './infrastructure/persistence/transporteurs.repository';
import { TransporteursController } from './presentation/http/transporteurs.controller';
import { ModeReglementService } from './application/mode-reglement.service';
import { ModeReglementRepository } from './application/ports/mode-reglement.repository';
import { InMemoryModeReglementRepository, PgModeReglementRepository } from './infrastructure/persistence/mode-reglement.repository';
import { ModeReglementController } from './presentation/http/mode-reglement.controller';
import { SecteurService } from './application/secteur.service';
import { SecteurRepository } from './application/ports/secteur.repository';
import { InMemorySecteurRepository, PgSecteurRepository } from './infrastructure/persistence/secteur.repository';
import { SecteurController } from './presentation/http/secteur.controller';
import { ContactsService } from './application/contacts.service';
import { ContactsRepository } from './application/ports/contacts.repository';
import { InMemoryContactsRepository, PgContactsRepository } from './infrastructure/persistence/contacts.repository';
import { ContactsController } from './presentation/http/contacts.controller';
import { TypeApporteurService } from './application/type-apporteur.service';
import { TypeApporteurRepository } from './application/ports/type-apporteur.repository';
import { InMemoryTypeApporteurRepository, PgTypeApporteurRepository } from './infrastructure/persistence/type-apporteur.repository';
import { TypeApporteurController } from './presentation/http/type-apporteur.controller';
import { RacineComptableService } from './application/racine-comptable.service';
import { RacineComptableRepository } from './application/ports/racine-comptable.repository';
import { InMemoryRacineComptableRepository, PgRacineComptableRepository } from './infrastructure/persistence/racine-comptable.repository';
import { RacineComptableController } from './presentation/http/racine-comptable.controller';
import { DistillerieApporteuseService } from './application/distillerie-apporteuse.service';
import { DistillerieApporteuseRepository } from './application/ports/distillerie-apporteuse.repository';
import { InMemoryDistillerieApporteuseRepository, PgDistillerieApporteuseRepository } from './infrastructure/persistence/distillerie-apporteuse.repository';
import { DistillerieApporteuseController } from './presentation/http/distillerie-apporteuse.controller';
import { ZoneViticoleService } from './application/zone-viticole.service';
import { ZoneViticoleRepository } from './application/ports/zone-viticole.repository';
import { InMemoryZoneViticoleRepository, PgZoneViticoleRepository } from './infrastructure/persistence/zone-viticole.repository';
import { ZoneViticoleController } from './presentation/http/zone-viticole.controller';
import { ModeleImportapportDetailService } from './application/modele-importapport-detail.service';
import { ModeleImportapportDetailRepository } from './application/ports/modele-importapport-detail.repository';
import { InMemoryModeleImportapportDetailRepository, PgModeleImportapportDetailRepository } from './infrastructure/persistence/modele-importapport-detail.repository';
import { ModeleImportapportDetailController } from './presentation/http/modele-importapport-detail.controller';
import { DepotsService } from './application/depots.service';
import { DepotsRepository } from './application/ports/depots.repository';
import { InMemoryDepotsRepository, PgDepotsRepository } from './infrastructure/persistence/depots.repository';
import { DepotsController } from './presentation/http/depots.controller';
import { CourtiersService } from './application/courtiers.service';
import { CourtiersRepository } from './application/ports/courtiers.repository';
import { InMemoryCourtiersRepository, PgCourtiersRepository } from './infrastructure/persistence/courtiers.repository';
import { CourtiersController } from './presentation/http/courtiers.controller';
import { FOURNISSEURS_DU_SOCLE } from '../../core/socle/fournisseurs';
import { ImportContactsService } from './application/import-contacts.service';
import { ImportsTraitementsService } from './application/imports-traitements.service';
import { LectureClasseurPort, LiensApporteursContactsPort, ReferentielsImportPort, VilleClientXPort } from './application/ports/imports.ports';
import {
  LectureClasseurNonBranchee,
  LiensApporteursContactsNonBranches,
  ReferentielsImportEnMemoire,
  ReferentielsImportSurBase,
  VilleClientXNonBranchee,
} from './infrastructure/imports/imports.adapters';
import { AmorcageJeuEssaiImports, DepotsJeuEssai, JEU_ESSAI_EN_MEMOIRE } from './infrastructure/recette/amorcage-jeu-essai';
import { ImportsController } from './presentation/http/imports.controller';
import { ContactsGateway } from './public/contacts.gateway';
import { CourtiersGateway, TransporteursGateway } from './public/tiers.gateway';

/**
 * L18 — Imports de données.
 * Écrans d'origine : Importation des apports, Importation des apporteurs, Importation des collectes, Importation des contacts, Importation des données de Douence, Importation des données de MultiVin, Importation des données de UCVA, Importation des données de Violes, Fiche modèle d'importation apports, Table modèle d'importation apports.
 */
@Module({
  controllers: [SitesDistilleriesController, PartsTypesController, PartsCodemvtController, PartsLibelleMvtController, VitiCommunesController, VitiServicesController, VitiRecettesDouanesController, TransporteursController, ModeReglementController, SecteurController, ContactsController, TypeApporteurController, RacineComptableController, DistillerieApporteuseController, ZoneViticoleController, ModeleImportapportDetailController, DepotsController, CourtiersController, ImportsController],
  providers: [
    ...FOURNISSEURS_DU_SOCLE,
    ImportContactsService,
    ImportsTraitementsService,
    // Lecture des fichiers Excel (DEC-37) : port commun demandé au lead back ; refus explicite (501) en attendant.
    { provide: LectureClasseurPort, useFactory: (): LectureClasseurPort => new LectureClasseurNonBranchee() },
    // APPORTEURS et CONTACT_FONCTION lus sur la base (DEC-04) ; sans base, aucun apporteur ni fonction connus.
    {
      provide: ReferentielsImportPort,
      useFactory: (): ReferentielsImportPort => (hasDatabase() ? new ReferentielsImportSurBase() : new ReferentielsImportEnMemoire()),
    },
    // ZCODESPOSTAUX (L6) et APPORTEURS_CONTACTS (L5) : écriture par la surface public/ du propriétaire, absente (501).
    { provide: VilleClientXPort, useFactory: (): VilleClientXPort => new VilleClientXNonBranchee() },
    { provide: LiensApporteursContactsPort, useFactory: (): LiensApporteursContactsPort => new LiensApporteursContactsNonBranches() },
    ContactsGateway,
    CourtiersGateway,
    TransporteursGateway,
    // Jeu d'essai amorcé au démarrage sans base seulement ; avec une base, ce sont les fichiers database/jeu-essai/*.sql.
    { provide: JEU_ESSAI_EN_MEMOIRE, useFactory: (): boolean => !hasDatabase() },
    DepotsJeuEssai,
    AmorcageJeuEssaiImports,
    SitesDistilleriesService,
    {
      provide: SitesDistilleriesRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): SitesDistilleriesRepository => (hasDatabase() ? new PgSitesDistilleriesRepository() : new InMemorySitesDistilleriesRepository()),
    },
    PartsTypesService,
    {
      provide: PartsTypesRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): PartsTypesRepository => (hasDatabase() ? new PgPartsTypesRepository() : new InMemoryPartsTypesRepository()),
    },
    PartsCodemvtService,
    {
      provide: PartsCodemvtRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): PartsCodemvtRepository => (hasDatabase() ? new PgPartsCodemvtRepository() : new InMemoryPartsCodemvtRepository()),
    },
    PartsLibelleMvtService,
    {
      provide: PartsLibelleMvtRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): PartsLibelleMvtRepository => (hasDatabase() ? new PgPartsLibelleMvtRepository() : new InMemoryPartsLibelleMvtRepository()),
    },
    VitiCommunesService,
    {
      provide: VitiCommunesRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): VitiCommunesRepository => (hasDatabase() ? new PgVitiCommunesRepository() : new InMemoryVitiCommunesRepository()),
    },
    VitiServicesService,
    {
      provide: VitiServicesRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): VitiServicesRepository => (hasDatabase() ? new PgVitiServicesRepository() : new InMemoryVitiServicesRepository()),
    },
    VitiRecettesDouanesService,
    {
      provide: VitiRecettesDouanesRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): VitiRecettesDouanesRepository => (hasDatabase() ? new PgVitiRecettesDouanesRepository() : new InMemoryVitiRecettesDouanesRepository()),
    },
    TransporteursService,
    {
      provide: TransporteursRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): TransporteursRepository => (hasDatabase() ? new PgTransporteursRepository() : new InMemoryTransporteursRepository()),
    },
    ModeReglementService,
    {
      provide: ModeReglementRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): ModeReglementRepository => (hasDatabase() ? new PgModeReglementRepository() : new InMemoryModeReglementRepository()),
    },
    SecteurService,
    {
      provide: SecteurRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): SecteurRepository => (hasDatabase() ? new PgSecteurRepository() : new InMemorySecteurRepository()),
    },
    ContactsService,
    {
      provide: ContactsRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): ContactsRepository => (hasDatabase() ? new PgContactsRepository() : new InMemoryContactsRepository()),
    },
    TypeApporteurService,
    {
      provide: TypeApporteurRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): TypeApporteurRepository => (hasDatabase() ? new PgTypeApporteurRepository() : new InMemoryTypeApporteurRepository()),
    },
    RacineComptableService,
    {
      provide: RacineComptableRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): RacineComptableRepository => (hasDatabase() ? new PgRacineComptableRepository() : new InMemoryRacineComptableRepository()),
    },
    DistillerieApporteuseService,
    {
      provide: DistillerieApporteuseRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): DistillerieApporteuseRepository => (hasDatabase() ? new PgDistillerieApporteuseRepository() : new InMemoryDistillerieApporteuseRepository()),
    },
    ZoneViticoleService,
    {
      provide: ZoneViticoleRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): ZoneViticoleRepository => (hasDatabase() ? new PgZoneViticoleRepository() : new InMemoryZoneViticoleRepository()),
    },
    ModeleImportapportDetailService,
    {
      provide: ModeleImportapportDetailRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): ModeleImportapportDetailRepository => (hasDatabase() ? new PgModeleImportapportDetailRepository() : new InMemoryModeleImportapportDetailRepository()),
    },
    DepotsService,
    {
      provide: DepotsRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): DepotsRepository => (hasDatabase() ? new PgDepotsRepository() : new InMemoryDepotsRepository()),
    },
    CourtiersService,
    {
      provide: CourtiersRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): CourtiersRepository => (hasDatabase() ? new PgCourtiersRepository() : new InMemoryCourtiersRepository()),
    }
  ],
  // Surface publique (public/) pour les modules appelants (L5 : contacts ; L7 : courtiers et transporteurs).
  exports: [ContactsGateway, CourtiersGateway, TransporteursGateway],
})
export class ImportsDeDonneesModule {}
