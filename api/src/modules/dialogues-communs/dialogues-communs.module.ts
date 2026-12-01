import { Module } from '@nestjs/common';
import { hasDatabase } from '../../core/persistence/database';
import { PiecesJointesService } from './application/pieces-jointes.service';
import { PiecesJointesRepository } from './application/ports/pieces-jointes.repository';
import { InMemoryPiecesJointesRepository, PgPiecesJointesRepository } from './infrastructure/persistence/pieces-jointes.repository';
import { PiecesJointesController } from './presentation/http/pieces-jointes.controller';
import { ApporteursService } from './application/apporteurs.service';
import { ApporteursRepository } from './application/ports/apporteurs.repository';
import { InMemoryApporteursRepository, PgApporteursRepository } from './infrastructure/persistence/apporteurs.repository';
import { ApporteursController } from './presentation/http/apporteurs.controller';
import { DeclarationRecolteService } from './application/declaration-recolte.service';
import { DeclarationRecolteRepository } from './application/ports/declaration-recolte.repository';
import { InMemoryDeclarationRecolteRepository, PgDeclarationRecolteRepository } from './infrastructure/persistence/declaration-recolte.repository';
import { DeclarationRecolteController } from './presentation/http/declaration-recolte.controller';
import { BasePaiementCollecteService } from './application/base-paiement-collecte.service';
import { BasePaiementCollecteRepository } from './application/ports/base-paiement-collecte.repository';
import { InMemoryBasePaiementCollecteRepository, PgBasePaiementCollecteRepository } from './infrastructure/persistence/base-paiement-collecte.repository';
import { BasePaiementCollecteController } from './presentation/http/base-paiement-collecte.controller';
import { Sv8VolumeService } from './application/sv8-volume.service';
import { Sv8VolumeRepository } from './application/ports/sv8-volume.repository';
import { InMemorySv8VolumeRepository, PgSv8VolumeRepository } from './infrastructure/persistence/sv8-volume.repository';
import { Sv8VolumeController } from './presentation/http/sv8-volume.controller';
import { FOURNISSEURS_DU_SOCLE } from '../../core/socle/fournisseurs';
import { ReferentielSaisiePort } from './application/ports/referentiel-saisie.port';
import { ReferentielSaisieEnMemoire, ReferentielSaisieSurBase } from './infrastructure/persistence/referentiel-saisie.adapter';
import { SaisieCollecteService } from './application/saisie-collecte.service';
import { SaisieDeclarationsService } from './application/saisie-declarations.service';
import { SaisieSv8Service } from './application/saisie-sv8.service';
import { PiecesJointesLieesService } from './application/pieces-jointes-liees.service';
import { FichesDeVersionService } from './application/fiches-de-version.service';
import { FichesDeVersionPort } from './application/ports/fiches-de-version.port';
import { FichesDeVersionEnMemoire } from './infrastructure/fichiers/fiches-de-version.adapter';
import { FichesDeVersionController } from './presentation/http/fiches-de-version.controller';
import { AmorcageJeuEssaiRecette, JEU_ESSAI_EN_MEMOIRE } from './infrastructure/recette/amorcage-jeu-essai';
import { PRODUITS_DE_ZONE_JEU_ESSAI, ZONES_JEU_ESSAI } from './infrastructure/recette/jeu-essai';

/**
 * L20 — Dialogues communs.
 * Écrans d'origine : Fiches de version logiciel, Sélection de Mois et Année, PopupFenMDI, PopupFenModeMDI, Wgt_Bouton, ZI_APPORTEURS_CONTACT, ZI_COLLECTE, ZI_DR_SV8, Sélection d'une date, Choix param, Complements saisie, Complements saisie selection, Liste des fournisseurs, Cycle De Vie Bannette, Cycle De Vie Facture, Liste Adresse electronique de facturation, Popup Combo Selection Multiple jeton, Resultat select, Sélection d'une date, Choix imprimante, Choix param 2, Détail du paramètre, Interne gestion pieces jointes, Sélection, Selection 2, Tables liées, Sélection d'une date, Liste des villes et des codes postaux, Popup, Multi sel.
 */
@Module({
  controllers: [PiecesJointesController, ApporteursController, DeclarationRecolteController, BasePaiementCollecteController, Sv8VolumeController, FichesDeVersionController],
  providers: [
    PiecesJointesService,
    {
      provide: PiecesJointesRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): PiecesJointesRepository => (hasDatabase() ? new PgPiecesJointesRepository() : new InMemoryPiecesJointesRepository()),
    },
    ApporteursService,
    {
      provide: ApporteursRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): ApporteursRepository => (hasDatabase() ? new PgApporteursRepository() : new InMemoryApporteursRepository()),
    },
    DeclarationRecolteService,
    {
      provide: DeclarationRecolteRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): DeclarationRecolteRepository => (hasDatabase() ? new PgDeclarationRecolteRepository() : new InMemoryDeclarationRecolteRepository()),
    },
    BasePaiementCollecteService,
    {
      provide: BasePaiementCollecteRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): BasePaiementCollecteRepository => (hasDatabase() ? new PgBasePaiementCollecteRepository() : new InMemoryBasePaiementCollecteRepository()),
    },
    Sv8VolumeService,
    {
      provide: Sv8VolumeRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): Sv8VolumeRepository => (hasDatabase() ? new PgSv8VolumeRepository() : new InMemorySv8VolumeRepository()),
    },
    // Ports du socle : horloge, transaction, sessions, paramètres (DEC-13).
    ...FOURNISSEURS_DU_SOCLE,
    {
      // Jeu d'essai du lot amorcé au démarrage sans base seulement (recette avec l'API en mémoire), comme celui du lot
      // parametrage (amorcerCampagnes) : avec une base, rien n'est amorcé, c'est database/jeu-essai/dialogues-communs.sql
      // qui est chargé. À reprendre si le lead back ajoute un réglage de recette dédié dans core/config/env.ts.
      provide: JEU_ESSAI_EN_MEMOIRE,
      useFactory: (): boolean => !hasDatabase(),
    },
    {
      provide: ReferentielSaisiePort,
      // Lecture de ZONE_VITICOLE, SV8_ZONE_VITICOLE_PRODUIT et FACTURES_ENTETES (DEC-04) ; sans base, vide, ou les
      // zones et taux du jeu d'essai si celui-ci est amorcé.
      useFactory: (jeuEssai: boolean): ReferentielSaisiePort => {
        if (hasDatabase()) return new ReferentielSaisieSurBase();
        return jeuEssai ? new ReferentielSaisieEnMemoire(ZONES_JEU_ESSAI, PRODUITS_DE_ZONE_JEU_ESSAI) : new ReferentielSaisieEnMemoire();
      },
      inject: [JEU_ESSAI_EN_MEMOIRE],
    },
    AmorcageJeuEssaiRecette,
    // Grilles de saisie en masse et pièces jointes (CONTRAT.md).
    SaisieCollecteService,
    SaisieDeclarationsService,
    SaisieSv8Service,
    PiecesJointesLieesService,
    // Fiches de version logiciel (Fiches de version logiciel ; consigne du référent, carnet des décisions).
    FichesDeVersionService,
    {
      provide: FichesDeVersionPort,
      // Doublure vide en attendant le réglage FICHES_VERSION_DOSSIER (lead back, core/config/env.ts) ;
      // il sera branché ici : new FichesDeVersionSurDossier(env.fichesVersionDossier).
      useFactory: (): FichesDeVersionPort => new FichesDeVersionEnMemoire(),
    },
  ],
})
export class DialoguesCommunsModule {}
