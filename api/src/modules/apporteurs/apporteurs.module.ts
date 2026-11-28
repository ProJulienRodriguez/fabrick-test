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

/**
 * L5 — Apporteurs.
 * Écrans d'origine : Fen_SR_Apporteurs, Fiche_APPORTEURS, Fiche_CCCAVET4, Fiche_CONTACTS, Fiche_CONTACT_FONCTION, Fiche_DISTILLERIE_APPORTEUSE, Fiche_SECTEUR, Fiche_SITES_DISTILLERIES, Fiche_TYPE_APPORTEUR, Fiche_VITI_COMMUNES, Fiche_VITI_SERVICES, Fiche_ZONE_VITICOLE, Table_APPORTEURS, Table_CCCAVET4, Table_CONTACTS, Table_CONTACT_FONCTION, Table_DISTILLERIE_APPORTEUSE, Table_SECTEUR, Table_SITES_DISTILLERIES, Table_TYPE_APPORTEUR, Table_VITI_COMMUNES, Table_VITI_SERVICES, Table_ZONE_VITICOLE.
 */
@Module({
  controllers: [SousEntrepositairesController, ApporteursContactsController, Cccavet4Controller],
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
    }
  ],
})
export class ApporteursModule {}
