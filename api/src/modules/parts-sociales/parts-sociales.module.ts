import { Module } from '@nestjs/common';
import { hasDatabase } from '../../core/persistence/database';
import { FOURNISSEURS_DU_SOCLE } from '../../core/socle/fournisseurs';
import { ArreteDesPartsService } from './application/arrete-des-parts.service';
import { ControlePartsSurDrService } from './application/controle-parts-sur-dr.service';
import { ExportAgService } from './application/export-ag.service';
import { PartsHistoriqueMvtService } from './application/parts-historique-mvt.service';
import { ContextePartsPort } from './application/ports/contexte-parts.port';
import { LecturesExportAgPort } from './application/ports/lectures-export-ag.port';
import { PartsHistoriqueMvtRepository } from './application/ports/parts-historique-mvt.repository';
import { ContextePartsEnMemoire, ContextePartsSurBase } from './infrastructure/persistence/contexte-parts.adapter';
import { LecturesExportAgEnMemoire, LecturesExportAgSurBase } from './infrastructure/persistence/lectures-export-ag.adapter';
import { InMemoryPartsHistoriqueMvtRepository, PgPartsHistoriqueMvtRepository } from './infrastructure/persistence/parts-historique-mvt.repository';
import { AmorcageJeuEssaiPartsSociales, JEU_ESSAI_EN_MEMOIRE } from './infrastructure/recette/amorcage-jeu-essai';
import { EXPORT_AG_JEU_ESSAI } from './infrastructure/recette/jeu-essai';
import { PartsHistoriqueMvtController } from './presentation/http/parts-historique-mvt.controller';

/**
 * L11 — Parts sociales.
 * Écrans d'origine : Contrôle des parts sociales sur déclaration de récolte, Exportation des parts sociales Invitation AG, Fiche code mouvement, Fiche mouvement part sociale, Fiche libellé de mouvement, Fiche type part sociale, Liste des codes mouvements, Liste de l'historique des parts sociales, Liste des libelles des mouvements, Liste des types de parts sociales.
 */
@Module({
  controllers: [PartsHistoriqueMvtController],
  providers: [
    ...FOURNISSEURS_DU_SOCLE,
    PartsHistoriqueMvtService,
    ArreteDesPartsService,
    ControlePartsSurDrService,
    {
      provide: PartsHistoriqueMvtRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): PartsHistoriqueMvtRepository => (hasDatabase() ? new PgPartsHistoriqueMvtRepository() : new InMemoryPartsHistoriqueMvtRepository()),
    },
    {
      provide: ContextePartsPort,
      // Lectures sur la base si DATABASE_URL est défini ; sans base, doublure vide (aucun code mouvement, solde 0).
      useFactory: (): ContextePartsPort => (hasDatabase() ? new ContextePartsSurBase() : new ContextePartsEnMemoire()),
    },
    ExportAgService,
    {
      provide: LecturesExportAgPort,
      // Export « Invitation AG » : lectures sur la base si DATABASE_URL est défini ; sans base, doublure du jeu d'essai,
      // soldes calculés sur les mouvements du dépôt en mémoire.
      useFactory: (mouvements: PartsHistoriqueMvtRepository): LecturesExportAgPort =>
        hasDatabase() ? new LecturesExportAgSurBase() : new LecturesExportAgEnMemoire(mouvements, EXPORT_AG_JEU_ESSAI),
      inject: [PartsHistoriqueMvtRepository],
    },
    {
      // Jeu d'essai amorcé au démarrage sans base seulement (recette avec l'API en mémoire) ; avec une base, c'est
      // database/jeu-essai/parts-sociales.sql qui est chargé.
      provide: JEU_ESSAI_EN_MEMOIRE,
      useFactory: (): boolean => !hasDatabase(),
    },
    AmorcageJeuEssaiPartsSociales,
  ],
})
export class PartsSocialesModule {}
