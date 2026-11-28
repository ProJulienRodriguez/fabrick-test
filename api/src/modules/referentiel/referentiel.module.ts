import { Module } from '@nestjs/common';
import { hasDatabase } from '../../core/persistence/database';
import { SysParamsDefinitionsService } from './application/sys-params-definitions.service';
import { SysParamsDefinitionsRepository } from './application/ports/sys-params-definitions.repository';
import { InMemorySysParamsDefinitionsRepository, PgSysParamsDefinitionsRepository } from './infrastructure/persistence/sys-params-definitions.repository';
import { SysParamsDefinitionsController } from './presentation/http/sys-params-definitions.controller';
import { SysParametresAffichagesPreFiltresService } from './application/sys-parametres-affichages-pre-filtres.service';
import { SysParametresAffichagesPreFiltresRepository } from './application/ports/sys-parametres-affichages-pre-filtres.repository';
import { InMemorySysParametresAffichagesPreFiltresRepository, PgSysParametresAffichagesPreFiltresRepository } from './infrastructure/persistence/sys-parametres-affichages-pre-filtres.repository';
import { SysParametresAffichagesPreFiltresController } from './presentation/http/sys-parametres-affichages-pre-filtres.controller';
import { SysParametresVersionService } from './application/sys-parametres-version.service';
import { SysParametresVersionRepository } from './application/ports/sys-parametres-version.repository';
import { InMemorySysParametresVersionRepository, PgSysParametresVersionRepository } from './infrastructure/persistence/sys-parametres-version.repository';
import { SysParametresVersionController } from './presentation/http/sys-parametres-version.controller';
import { GestionGroupesUtilisateursService } from './application/gestion-groupes-utilisateurs.service';
import { GestionGroupesUtilisateursRepository } from './application/ports/gestion-groupes-utilisateurs.repository';
import { InMemoryGestionGroupesUtilisateursRepository, PgGestionGroupesUtilisateursRepository } from './infrastructure/persistence/gestion-groupes-utilisateurs.repository';
import { GestionGroupesUtilisateursController } from './presentation/http/gestion-groupes-utilisateurs.controller';
import { LienInternetService } from './application/lien-internet.service';
import { LienInternetRepository } from './application/ports/lien-internet.repository';
import { InMemoryLienInternetRepository, PgLienInternetRepository } from './infrastructure/persistence/lien-internet.repository';
import { LienInternetController } from './presentation/http/lien-internet.controller';
import { TypesDroitsService } from './application/types-droits.service';
import { TypesDroitsRepository } from './application/ports/types-droits.repository';
import { InMemoryTypesDroitsRepository, PgTypesDroitsRepository } from './infrastructure/persistence/types-droits.repository';
import { TypesDroitsController } from './presentation/http/types-droits.controller';
import { ProduitsDouanesService } from './application/produits-douanes.service';
import { ProduitsDouanesRepository } from './application/ports/produits-douanes.repository';
import { InMemoryProduitsDouanesRepository, PgProduitsDouanesRepository } from './infrastructure/persistence/produits-douanes.repository';
import { ProduitsDouanesController } from './presentation/http/produits-douanes.controller';
import { FamillesProduitsService } from './application/familles-produits.service';
import { FamillesProduitsRepository } from './application/ports/familles-produits.repository';
import { InMemoryFamillesProduitsRepository, PgFamillesProduitsRepository } from './infrastructure/persistence/familles-produits.repository';
import { FamillesProduitsController } from './presentation/http/familles-produits.controller';
import { UnitesStockagesService } from './application/unites-stockages.service';
import { UnitesStockagesRepository } from './application/ports/unites-stockages.repository';
import { InMemoryUnitesStockagesRepository, PgUnitesStockagesRepository } from './infrastructure/persistence/unites-stockages.repository';
import { UnitesStockagesController } from './presentation/http/unites-stockages.controller';
import { ProduitsService } from './application/produits.service';
import { ProduitsRepository } from './application/ports/produits.repository';
import { InMemoryProduitsRepository, PgProduitsRepository } from './infrastructure/persistence/produits.repository';
import { ProduitsController } from './presentation/http/produits.controller';
import { FournisseursService } from './application/fournisseurs.service';
import { FournisseursRepository } from './application/ports/fournisseurs.repository';
import { InMemoryFournisseursRepository, PgFournisseursRepository } from './infrastructure/persistence/fournisseurs.repository';
import { FournisseursController } from './presentation/http/fournisseurs.controller';
import { ContactFonctionService } from './application/contact-fonction.service';
import { ContactFonctionRepository } from './application/ports/contact-fonction.repository';
import { InMemoryContactFonctionRepository, PgContactFonctionRepository } from './infrastructure/persistence/contact-fonction.repository';
import { ContactFonctionController } from './presentation/http/contact-fonction.controller';
import { EmailingDetailContactsService } from './application/emailing-detail-contacts.service';
import { EmailingDetailContactsRepository } from './application/ports/emailing-detail-contacts.repository';
import { InMemoryEmailingDetailContactsRepository, PgEmailingDetailContactsRepository } from './infrastructure/persistence/emailing-detail-contacts.repository';
import { EmailingDetailContactsController } from './presentation/http/emailing-detail-contacts.controller';
import { CompteursService } from './application/compteurs.service';
import { CompteursRepository } from './application/ports/compteurs.repository';
import { InMemoryCompteursRepository, PgCompteursRepository } from './infrastructure/persistence/compteurs.repository';
import { CompteursController } from './presentation/http/compteurs.controller';
import { TypevinService } from './application/typevin.service';
import { TypevinRepository } from './application/ports/typevin.repository';
import { InMemoryTypevinRepository, PgTypevinRepository } from './infrastructure/persistence/typevin.repository';
import { TypevinController } from './presentation/http/typevin.controller';
import { ApportFamilleService } from './application/apport-famille.service';
import { ApportFamilleRepository } from './application/ports/apport-famille.repository';
import { InMemoryApportFamilleRepository, PgApportFamilleRepository } from './infrastructure/persistence/apport-famille.repository';
import { ApportFamilleController } from './presentation/http/apport-famille.controller';
import { ApportTypeService } from './application/apport-type.service';
import { ApportTypeRepository } from './application/ports/apport-type.repository';
import { InMemoryApportTypeRepository, PgApportTypeRepository } from './infrastructure/persistence/apport-type.repository';
import { ApportTypeController } from './presentation/http/apport-type.controller';
import { ClientsService } from './application/clients.service';
import { ClientsRepository } from './application/ports/clients.repository';
import { InMemoryClientsRepository, PgClientsRepository } from './infrastructure/persistence/clients.repository';
import { ClientsController } from './presentation/http/clients.controller';
import { TexteCourrierService } from './application/texte-courrier.service';
import { TexteCourrierRepository } from './application/ports/texte-courrier.repository';
import { InMemoryTexteCourrierRepository, PgTexteCourrierRepository } from './infrastructure/persistence/texte-courrier.repository';
import { TexteCourrierController } from './presentation/http/texte-courrier.controller';
import { FamillesProduitsDouanesService } from './application/familles-produits-douanes.service';
import { FamillesProduitsDouanesRepository } from './application/ports/familles-produits-douanes.repository';
import { InMemoryFamillesProduitsDouanesRepository, PgFamillesProduitsDouanesRepository } from './infrastructure/persistence/familles-produits-douanes.repository';
import { FamillesProduitsDouanesController } from './presentation/http/familles-produits-douanes.controller';
import { ContratService } from './application/contrat.service';
import { ContratRepository } from './application/ports/contrat.repository';
import { InMemoryContratRepository, PgContratRepository } from './infrastructure/persistence/contrat.repository';
import { ContratController } from './presentation/http/contrat.controller';
import { Sv8ProduitService } from './application/sv8-produit.service';
import { Sv8ProduitRepository } from './application/ports/sv8-produit.repository';
import { InMemorySv8ProduitRepository, PgSv8ProduitRepository } from './infrastructure/persistence/sv8-produit.repository';
import { Sv8ProduitController } from './presentation/http/sv8-produit.controller';
import { Sv8ZoneViticoleProduitService } from './application/sv8-zone-viticole-produit.service';
import { Sv8ZoneViticoleProduitRepository } from './application/ports/sv8-zone-viticole-produit.repository';
import { InMemorySv8ZoneViticoleProduitRepository, PgSv8ZoneViticoleProduitRepository } from './infrastructure/persistence/sv8-zone-viticole-produit.repository';
import { Sv8ZoneViticoleProduitController } from './presentation/http/sv8-zone-viticole-produit.controller';
import { MessageseditionsService } from './application/messageseditions.service';
import { MessageseditionsRepository } from './application/ports/messageseditions.repository';
import { InMemoryMessageseditionsRepository, PgMessageseditionsRepository } from './infrastructure/persistence/messageseditions.repository';
import { MessageseditionsController } from './presentation/http/messageseditions.controller';
import { ModeleImportapportEnteteService } from './application/modele-importapport-entete.service';
import { ModeleImportapportEnteteRepository } from './application/ports/modele-importapport-entete.repository';
import { InMemoryModeleImportapportEnteteRepository, PgModeleImportapportEnteteRepository } from './infrastructure/persistence/modele-importapport-entete.repository';
import { ModeleImportapportEnteteController } from './presentation/http/modele-importapport-entete.controller';
import { TvaTauxService } from './application/tva-taux.service';
import { TvaTauxRepository } from './application/ports/tva-taux.repository';
import { InMemoryTvaTauxRepository, PgTvaTauxRepository } from './infrastructure/persistence/tva-taux.repository';
import { TvaTauxController } from './presentation/http/tva-taux.controller';
import { FamillesProduitsPaiementService } from './application/familles-produits-paiement.service';
import { FamillesProduitsPaiementRepository } from './application/ports/familles-produits-paiement.repository';
import { InMemoryFamillesProduitsPaiementRepository, PgFamillesProduitsPaiementRepository } from './infrastructure/persistence/familles-produits-paiement.repository';
import { FamillesProduitsPaiementController } from './presentation/http/familles-produits-paiement.controller';
import { ProduitsPaiementService } from './application/produits-paiement.service';
import { ProduitsPaiementRepository } from './application/ports/produits-paiement.repository';
import { InMemoryProduitsPaiementRepository, PgProduitsPaiementRepository } from './infrastructure/persistence/produits-paiement.repository';
import { ProduitsPaiementController } from './presentation/http/produits-paiement.controller';
import { PrefacturesLignesService } from './application/prefactures-lignes.service';
import { PrefacturesLignesRepository } from './application/ports/prefactures-lignes.repository';
import { InMemoryPrefacturesLignesRepository, PgPrefacturesLignesRepository } from './infrastructure/persistence/prefactures-lignes.repository';
import { PrefacturesLignesController } from './presentation/http/prefactures-lignes.controller';
import { PrefacturesTvaDetailService } from './application/prefactures-tva-detail.service';
import { PrefacturesTvaDetailRepository } from './application/ports/prefactures-tva-detail.repository';
import { InMemoryPrefacturesTvaDetailRepository, PgPrefacturesTvaDetailRepository } from './infrastructure/persistence/prefactures-tva-detail.repository';
import { PrefacturesTvaDetailController } from './presentation/http/prefactures-tva-detail.controller';
import { VirementsService } from './application/virements.service';
import { VirementsRepository } from './application/ports/virements.repository';
import { InMemoryVirementsRepository, PgVirementsRepository } from './infrastructure/persistence/virements.repository';
import { VirementsController } from './presentation/http/virements.controller';
import { ExportsComptablesService } from './application/exports-comptables.service';
import { ExportsComptablesRepository } from './application/ports/exports-comptables.repository';
import { InMemoryExportsComptablesRepository, PgExportsComptablesRepository } from './infrastructure/persistence/exports-comptables.repository';
import { ExportsComptablesController } from './presentation/http/exports-comptables.controller';
import { CuvesService } from './application/cuves.service';
import { CuvesRepository } from './application/ports/cuves.repository';
import { InMemoryCuvesRepository, PgCuvesRepository } from './infrastructure/persistence/cuves.repository';
import { CuvesController } from './presentation/http/cuves.controller';
import { TypeAlcoolService } from './application/type-alcool.service';
import { TypeAlcoolRepository } from './application/ports/type-alcool.repository';
import { InMemoryTypeAlcoolRepository, PgTypeAlcoolRepository } from './infrastructure/persistence/type-alcool.repository';
import { TypeAlcoolController } from './presentation/http/type-alcool.controller';
import { NomenclatureCeeService } from './application/nomenclature-cee.service';
import { NomenclatureCeeRepository } from './application/ports/nomenclature-cee.repository';
import { InMemoryNomenclatureCeeRepository, PgNomenclatureCeeRepository } from './infrastructure/persistence/nomenclature-cee.repository';
import { NomenclatureCeeController } from './presentation/http/nomenclature-cee.controller';
import { OperationsEntetesSupprimeesService } from './application/operations-entetes-supprimees.service';
import { OperationsEntetesSupprimeesRepository } from './application/ports/operations-entetes-supprimees.repository';
import { InMemoryOperationsEntetesSupprimeesRepository, PgOperationsEntetesSupprimeesRepository } from './infrastructure/persistence/operations-entetes-supprimees.repository';
import { OperationsEntetesSupprimeesController } from './presentation/http/operations-entetes-supprimees.controller';
import { OperationsLignesSupprimeesService } from './application/operations-lignes-supprimees.service';
import { OperationsLignesSupprimeesRepository } from './application/ports/operations-lignes-supprimees.repository';
import { InMemoryOperationsLignesSupprimeesRepository, PgOperationsLignesSupprimeesRepository } from './infrastructure/persistence/operations-lignes-supprimees.repository';
import { OperationsLignesSupprimeesController } from './presentation/http/operations-lignes-supprimees.controller';

/**
 * Référentiel (tables qu'aucun écran n'écrit).
 * Écrans d'origine : aucun.
 */
@Module({
  controllers: [SysParamsDefinitionsController, SysParametresAffichagesPreFiltresController, SysParametresVersionController, GestionGroupesUtilisateursController, LienInternetController, TypesDroitsController, ProduitsDouanesController, FamillesProduitsController, UnitesStockagesController, ProduitsController, FournisseursController, ContactFonctionController, EmailingDetailContactsController, CompteursController, TypevinController, ApportFamilleController, ApportTypeController, ClientsController, TexteCourrierController, FamillesProduitsDouanesController, ContratController, Sv8ProduitController, Sv8ZoneViticoleProduitController, MessageseditionsController, ModeleImportapportEnteteController, TvaTauxController, FamillesProduitsPaiementController, ProduitsPaiementController, PrefacturesLignesController, PrefacturesTvaDetailController, VirementsController, ExportsComptablesController, CuvesController, TypeAlcoolController, NomenclatureCeeController, OperationsEntetesSupprimeesController, OperationsLignesSupprimeesController],
  providers: [
    SysParamsDefinitionsService,
    {
      provide: SysParamsDefinitionsRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): SysParamsDefinitionsRepository => (hasDatabase() ? new PgSysParamsDefinitionsRepository() : new InMemorySysParamsDefinitionsRepository()),
    },
    SysParametresAffichagesPreFiltresService,
    {
      provide: SysParametresAffichagesPreFiltresRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): SysParametresAffichagesPreFiltresRepository => (hasDatabase() ? new PgSysParametresAffichagesPreFiltresRepository() : new InMemorySysParametresAffichagesPreFiltresRepository()),
    },
    SysParametresVersionService,
    {
      provide: SysParametresVersionRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): SysParametresVersionRepository => (hasDatabase() ? new PgSysParametresVersionRepository() : new InMemorySysParametresVersionRepository()),
    },
    GestionGroupesUtilisateursService,
    {
      provide: GestionGroupesUtilisateursRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): GestionGroupesUtilisateursRepository => (hasDatabase() ? new PgGestionGroupesUtilisateursRepository() : new InMemoryGestionGroupesUtilisateursRepository()),
    },
    LienInternetService,
    {
      provide: LienInternetRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): LienInternetRepository => (hasDatabase() ? new PgLienInternetRepository() : new InMemoryLienInternetRepository()),
    },
    TypesDroitsService,
    {
      provide: TypesDroitsRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): TypesDroitsRepository => (hasDatabase() ? new PgTypesDroitsRepository() : new InMemoryTypesDroitsRepository()),
    },
    ProduitsDouanesService,
    {
      provide: ProduitsDouanesRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): ProduitsDouanesRepository => (hasDatabase() ? new PgProduitsDouanesRepository() : new InMemoryProduitsDouanesRepository()),
    },
    FamillesProduitsService,
    {
      provide: FamillesProduitsRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): FamillesProduitsRepository => (hasDatabase() ? new PgFamillesProduitsRepository() : new InMemoryFamillesProduitsRepository()),
    },
    UnitesStockagesService,
    {
      provide: UnitesStockagesRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): UnitesStockagesRepository => (hasDatabase() ? new PgUnitesStockagesRepository() : new InMemoryUnitesStockagesRepository()),
    },
    ProduitsService,
    {
      provide: ProduitsRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): ProduitsRepository => (hasDatabase() ? new PgProduitsRepository() : new InMemoryProduitsRepository()),
    },
    FournisseursService,
    {
      provide: FournisseursRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): FournisseursRepository => (hasDatabase() ? new PgFournisseursRepository() : new InMemoryFournisseursRepository()),
    },
    ContactFonctionService,
    {
      provide: ContactFonctionRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): ContactFonctionRepository => (hasDatabase() ? new PgContactFonctionRepository() : new InMemoryContactFonctionRepository()),
    },
    EmailingDetailContactsService,
    {
      provide: EmailingDetailContactsRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): EmailingDetailContactsRepository => (hasDatabase() ? new PgEmailingDetailContactsRepository() : new InMemoryEmailingDetailContactsRepository()),
    },
    CompteursService,
    {
      provide: CompteursRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): CompteursRepository => (hasDatabase() ? new PgCompteursRepository() : new InMemoryCompteursRepository()),
    },
    TypevinService,
    {
      provide: TypevinRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): TypevinRepository => (hasDatabase() ? new PgTypevinRepository() : new InMemoryTypevinRepository()),
    },
    ApportFamilleService,
    {
      provide: ApportFamilleRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): ApportFamilleRepository => (hasDatabase() ? new PgApportFamilleRepository() : new InMemoryApportFamilleRepository()),
    },
    ApportTypeService,
    {
      provide: ApportTypeRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): ApportTypeRepository => (hasDatabase() ? new PgApportTypeRepository() : new InMemoryApportTypeRepository()),
    },
    ClientsService,
    {
      provide: ClientsRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): ClientsRepository => (hasDatabase() ? new PgClientsRepository() : new InMemoryClientsRepository()),
    },
    TexteCourrierService,
    {
      provide: TexteCourrierRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): TexteCourrierRepository => (hasDatabase() ? new PgTexteCourrierRepository() : new InMemoryTexteCourrierRepository()),
    },
    FamillesProduitsDouanesService,
    {
      provide: FamillesProduitsDouanesRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): FamillesProduitsDouanesRepository => (hasDatabase() ? new PgFamillesProduitsDouanesRepository() : new InMemoryFamillesProduitsDouanesRepository()),
    },
    ContratService,
    {
      provide: ContratRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): ContratRepository => (hasDatabase() ? new PgContratRepository() : new InMemoryContratRepository()),
    },
    Sv8ProduitService,
    {
      provide: Sv8ProduitRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): Sv8ProduitRepository => (hasDatabase() ? new PgSv8ProduitRepository() : new InMemorySv8ProduitRepository()),
    },
    Sv8ZoneViticoleProduitService,
    {
      provide: Sv8ZoneViticoleProduitRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): Sv8ZoneViticoleProduitRepository => (hasDatabase() ? new PgSv8ZoneViticoleProduitRepository() : new InMemorySv8ZoneViticoleProduitRepository()),
    },
    MessageseditionsService,
    {
      provide: MessageseditionsRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): MessageseditionsRepository => (hasDatabase() ? new PgMessageseditionsRepository() : new InMemoryMessageseditionsRepository()),
    },
    ModeleImportapportEnteteService,
    {
      provide: ModeleImportapportEnteteRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): ModeleImportapportEnteteRepository => (hasDatabase() ? new PgModeleImportapportEnteteRepository() : new InMemoryModeleImportapportEnteteRepository()),
    },
    TvaTauxService,
    {
      provide: TvaTauxRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): TvaTauxRepository => (hasDatabase() ? new PgTvaTauxRepository() : new InMemoryTvaTauxRepository()),
    },
    FamillesProduitsPaiementService,
    {
      provide: FamillesProduitsPaiementRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): FamillesProduitsPaiementRepository => (hasDatabase() ? new PgFamillesProduitsPaiementRepository() : new InMemoryFamillesProduitsPaiementRepository()),
    },
    ProduitsPaiementService,
    {
      provide: ProduitsPaiementRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): ProduitsPaiementRepository => (hasDatabase() ? new PgProduitsPaiementRepository() : new InMemoryProduitsPaiementRepository()),
    },
    PrefacturesLignesService,
    {
      provide: PrefacturesLignesRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): PrefacturesLignesRepository => (hasDatabase() ? new PgPrefacturesLignesRepository() : new InMemoryPrefacturesLignesRepository()),
    },
    PrefacturesTvaDetailService,
    {
      provide: PrefacturesTvaDetailRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): PrefacturesTvaDetailRepository => (hasDatabase() ? new PgPrefacturesTvaDetailRepository() : new InMemoryPrefacturesTvaDetailRepository()),
    },
    VirementsService,
    {
      provide: VirementsRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): VirementsRepository => (hasDatabase() ? new PgVirementsRepository() : new InMemoryVirementsRepository()),
    },
    ExportsComptablesService,
    {
      provide: ExportsComptablesRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): ExportsComptablesRepository => (hasDatabase() ? new PgExportsComptablesRepository() : new InMemoryExportsComptablesRepository()),
    },
    CuvesService,
    {
      provide: CuvesRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): CuvesRepository => (hasDatabase() ? new PgCuvesRepository() : new InMemoryCuvesRepository()),
    },
    TypeAlcoolService,
    {
      provide: TypeAlcoolRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): TypeAlcoolRepository => (hasDatabase() ? new PgTypeAlcoolRepository() : new InMemoryTypeAlcoolRepository()),
    },
    NomenclatureCeeService,
    {
      provide: NomenclatureCeeRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): NomenclatureCeeRepository => (hasDatabase() ? new PgNomenclatureCeeRepository() : new InMemoryNomenclatureCeeRepository()),
    },
    OperationsEntetesSupprimeesService,
    {
      provide: OperationsEntetesSupprimeesRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): OperationsEntetesSupprimeesRepository => (hasDatabase() ? new PgOperationsEntetesSupprimeesRepository() : new InMemoryOperationsEntetesSupprimeesRepository()),
    },
    OperationsLignesSupprimeesService,
    {
      provide: OperationsLignesSupprimeesRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): OperationsLignesSupprimeesRepository => (hasDatabase() ? new PgOperationsLignesSupprimeesRepository() : new InMemoryOperationsLignesSupprimeesRepository()),
    }
  ],
})
export class ReferentielModule {}
