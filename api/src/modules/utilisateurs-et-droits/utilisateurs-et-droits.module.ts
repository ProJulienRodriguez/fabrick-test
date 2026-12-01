import { Module } from '@nestjs/common';
import { hasDatabase } from '../../core/persistence/database';
import { FOURNISSEURS_DU_SOCLE } from '../../core/socle/fournisseurs';
import { SysCompteurJDBService } from './application/sys-compteurjdb.service';
import { SysCompteurJDBRepository } from './application/ports/sys-compteurjdb.repository';
import { InMemorySysCompteurJDBRepository, PgSysCompteurJDBRepository } from './infrastructure/persistence/sys-compteurjdb.repository';
import { SysCompteurJDBController } from './presentation/http/sys-compteurjdb.controller';
import { JournalDeBordService } from './application/journal-de-bord.service';
import { JournalDeBordRepository } from './application/ports/journal-de-bord.repository';
import { InMemoryJournalDeBordRepository, PgJournalDeBordRepository } from './infrastructure/persistence/journal-de-bord.repository';
import { JournalDeBordController } from './presentation/http/journal-de-bord.controller';
import { GroupesService } from './application/groupes.service';
import { GroupeRepository } from './application/ports/groupe.repository';
import { UtilisateurRepository } from './application/ports/utilisateur.repository';
import { UtilisateursService } from './application/utilisateurs.service';
import { VerrouillageService } from './application/verrouillage.service';
import { AmorcageGroupesRecette } from './infrastructure/amorcage-groupes-recette';
import { InMemoryGroupeRepository, PgGroupeRepository } from './infrastructure/persistence/groupe.repository';
import { InMemoryUtilisateurRepository, PgUtilisateurRepository } from './infrastructure/persistence/utilisateur.repository';
import { GroupesController } from './presentation/http/groupes.controller';
import { UtilisateursController } from './presentation/http/utilisateurs.controller';
import { VerrouillageController } from './presentation/http/verrouillage.controller';

/**
 * L12 — Utilisateurs et droits.
 * Écrans d'origine : Verrouillage du mot de passe, Gestion des groupes d'utilisateurs, Gestion des utilisateurs, Administration des utilisateurs, Création/Modification d'un utilisateur.
 */
@Module({
  controllers: [SysCompteurJDBController, JournalDeBordController, VerrouillageController, GroupesController, UtilisateursController],
  providers: [
    // Horloge, autorisation ([COM-R6]), sessions ([COM-R313]), empreintes, journal… : une instance pour tout le processus.
    ...FOURNISSEURS_DU_SOCLE,
    SysCompteurJDBService,
    {
      provide: SysCompteurJDBRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): SysCompteurJDBRepository => (hasDatabase() ? new PgSysCompteurJDBRepository() : new InMemorySysCompteurJDBRepository()),
    },
    JournalDeBordService,
    {
      provide: JournalDeBordRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): JournalDeBordRepository => (hasDatabase() ? new PgJournalDeBordRepository() : new InMemoryJournalDeBordRepository()),
    },
    VerrouillageService,
    // Groupes de recette (RECETTE_GROUPES, core/config/env.ts) créés au démarrage s'ils manquent ; rien sans réglage.
    AmorcageGroupesRecette,
    GroupesService,
    UtilisateursService,
    {
      provide: GroupeRepository,
      // Table `Groupe` demandée au lead back (DEC-18) ; en mémoire sans base.
      useFactory: (): GroupeRepository => (hasDatabase() ? new PgGroupeRepository() : new InMemoryGroupeRepository()),
    },
    {
      provide: UtilisateurRepository,
      // Table `Utilisateur` demandée au lead back (DEC-18) ; en mémoire sans base.
      useFactory: (): UtilisateurRepository => (hasDatabase() ? new PgUtilisateurRepository() : new InMemoryUtilisateurRepository()),
    },
  ],
})
export class UtilisateursEtDroitsModule {}
