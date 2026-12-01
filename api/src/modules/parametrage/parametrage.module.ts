import { Module } from '@nestjs/common';
import { hasDatabase } from '../../core/persistence/database';
import { SysChampsComplementsDefinitionService } from './application/sys-champs-complements-definition.service';
import { SysChampsComplementsDefinitionRepository } from './application/ports/sys-champs-complements-definition.repository';
import { InMemorySysChampsComplementsDefinitionRepository, PgSysChampsComplementsDefinitionRepository } from './infrastructure/persistence/sys-champs-complements-definition.repository';
import { SysChampsComplementsDefinitionController } from './presentation/http/sys-champs-complements-definition.controller';
import { TablesChampsComplementairesPort } from './application/ports/tables-champs-complementaires.port';
import { TablesChampsComplementairesDuSocle } from './infrastructure/tables-champs-complementaires-provisoire';
import { ChampsComplementairesPort } from '../../core/socle/champs-complementaires';
import { FOURNISSEURS_DU_SOCLE } from '../../core/socle/fournisseurs';
import { CampagnesService } from './application/campagnes.service';
import { CampagnesRepository } from './application/ports/campagnes.repository';
import { InMemoryCampagnesRepository, PgCampagnesRepository } from './infrastructure/persistence/campagnes.repository';
import { CampagnesController } from './presentation/http/campagnes.controller';
import { amorcerCampagnes } from './infrastructure/recette/jeu-essai';

/**
 * L4 — Paramétrage.
 * Écrans d'origine : SMTP : saisie du mot de passe, Fiche campagne, Société, Liste des campagnes, Compléments, Compléments, Compléments, Journal de bord, Ligne de journal de bord, Paramètres.
 */
@Module({
  controllers: [SysChampsComplementsDefinitionController, CampagnesController],
  providers: [
    SysChampsComplementsDefinitionService,
    {
      provide: SysChampsComplementsDefinitionRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): SysChampsComplementsDefinitionRepository => (hasDatabase() ? new PgSysChampsComplementsDefinitionRepository() : new InMemorySysChampsComplementsDefinitionRepository()),
    },
    ...FOURNISSEURS_DU_SOCLE,
    // [COM-R113] : liste des tables à champs complémentaires, fournie par le socle (DEC-29).
    {
      provide: TablesChampsComplementairesPort,
      useFactory: (socle: ChampsComplementairesPort): TablesChampsComplementairesPort => new TablesChampsComplementairesDuSocle(socle),
      inject: [ChampsComplementairesPort],
    },
    CampagnesService,
    {
      provide: CampagnesRepository,
      // Base (database/schema.sql, jeu d'essai database/jeu-essai/parametrage.sql) si DATABASE_URL est défini ;
      // en mémoire sinon, avec les mêmes campagnes fictives (infrastructure/recette/jeu-essai.ts).
      useFactory: async (): Promise<CampagnesRepository> => (hasDatabase() ? new PgCampagnesRepository() : amorcerCampagnes(new InMemoryCampagnesRepository())),
    }
  ],
})
export class ParametrageModule {}
