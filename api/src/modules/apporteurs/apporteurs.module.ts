import { Module } from '@nestjs/common';
import { hasDatabase } from '../../core/persistence/database';
import { SousEntrepositairesService } from './application/sous-entrepositaires.service';
import { SousEntrepositairesRepository } from './application/ports/sous-entrepositaires.repository';
import { InMemorySousEntrepositairesRepository, PgSousEntrepositairesRepository } from './infrastructure/persistence/sous-entrepositaires.repository';
import { SousEntrepositairesController } from './presentation/http/sous-entrepositaires.controller';
import { ApporteursContactsService } from './application/apporteurs-contacts.service';
import { ApporteursContactsRepository } from './application/ports/apporteurs-contacts.repository';
import { InMemoryApporteursContactsRepository, PgApporteursContactsRepository } from './infrastructure/persistence/apporteurs-contacts.repository';
import { ApporteursContactsController } from './presentation/http/apporteurs-contacts.controller';
import { Cccavet4Service } from './application/cccavet4.service';
import { Cccavet4Repository } from './application/ports/cccavet4.repository';
import { InMemoryCccavet4Repository, PgCccavet4Repository } from './infrastructure/persistence/cccavet4.repository';
import { Cccavet4Controller } from './presentation/http/cccavet4.controller';
import { ContactsReferentielPort } from './application/ports/contacts-referentiel.port';
import { ContactsReferentielProvisoire } from './infrastructure/contacts/contacts-referentiel.provisoire';
import { AmorcageJeuEssaiApporteurs, JEU_ESSAI_EN_MEMOIRE } from './infrastructure/recette/amorcage-jeu-essai';
import { SelectionRapideService } from './application/selection-rapide.service';
import { SelectionRapideSourcesPort } from './application/ports/selection-rapide-sources.port';
import { SourcesSelectionRapideProvisoires } from './infrastructure/selection-rapide/sources-selection-rapide.provisoire';
import { SelectionRapideController } from './presentation/http/selection-rapide.controller';

/**
 * L5 — Apporteurs.
 * Écrans d'origine : Sélection rapide %1, Fiche Apporteur, Fiche RIB/IBAN, Fiche contact, Fiche fonction de contact, Fiche distillerie apporteuse, Fiche secteur, Fiche site apporteur, fiche type d'apporteur, fiche commune de déclaration, Fiche service de viticulture, Fiche zone viticole, Liste des apporteurs, Liste des RIB/IBAN, Liste des contacts, Liste des fonctions des contacts, Liste des distilleries apporteuses, Liste des secteurs, Liste des sites apporteurs, Liste des types d'apporteurs, Liste des communes de déclaration, Liste des services de viticulture, Liste des zones viticoles.
 */
@Module({
  controllers: [SousEntrepositairesController, ApporteursContactsController, Cccavet4Controller, SelectionRapideController],
  providers: [
    SousEntrepositairesService,
    {
      provide: SousEntrepositairesRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): SousEntrepositairesRepository => (hasDatabase() ? new PgSousEntrepositairesRepository() : new InMemorySousEntrepositairesRepository()),
    },
    ApporteursContactsService,
    {
      provide: ApporteursContactsRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): ApporteursContactsRepository => (hasDatabase() ? new PgApporteursContactsRepository() : new InMemoryApporteursContactsRepository()),
    },
    Cccavet4Service,
    {
      provide: Cccavet4Repository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): Cccavet4Repository => (hasDatabase() ? new PgCccavet4Repository() : new InMemoryCccavet4Repository()),
    },
    {
      // Contacts (CONTACTS, propriété de L18) vus de L5. À reprendre : adaptateur provisoire sans écriture, à remplacer
      // par l'appel de la surface public/ du module imports-de-donnees quand L18 l'aura livrée.
      provide: ContactsReferentielPort,
      useClass: ContactsReferentielProvisoire,
    },
    {
      // Jeu d'essai amorcé au démarrage sans base seulement (recette avec l'API en mémoire) ; avec une base, c'est
      // database/jeu-essai/apporteurs.sql qui est chargé.
      provide: JEU_ESSAI_EN_MEMOIRE,
      useFactory: (): boolean => !hasDatabase(),
    },
    AmorcageJeuEssaiApporteurs,
    SelectionRapideService,
    {
      // Sélection rapide (Sélection rapide %1) : CCCAVET4 lue par son dépôt ; les tables des autres lots (APPORTEURS,
      // PARTS_HISTORIQUE_MVT, DECLARATION_RECOLTE, SV8_VOLUME, APPORTS) et la campagne en cours attendent la surface
      // public/ de leur propriétaire (DEC-31) : refus 501 d'ici là, sans lecture directe.
      provide: SelectionRapideSourcesPort,
      useFactory: (cccavet4: Cccavet4Repository): SelectionRapideSourcesPort => new SourcesSelectionRapideProvisoires(cccavet4),
      inject: [Cccavet4Repository],
    },
  ],
})
export class ApporteursModule {}
