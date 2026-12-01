import { Module } from '@nestjs/common';
import { hasDatabase } from '../../core/persistence/database';
import { FOURNISSEURS_DU_SOCLE } from '../../core/socle/fournisseurs';
import { ParametresPort } from '../../core/socle/ports-du-socle';
import { ControleEcritureParametrePort } from './application/ports/controle-ecriture-parametre.port';
import { ControleEcritureParLeSocle } from './infrastructure/socle/controle-ecriture-parametre.adapter';
import { SysParamsValeursService } from './application/sys-params-valeurs.service';
import { SysParamsValeursRepository } from './application/ports/sys-params-valeurs.repository';
import { InMemorySysParamsValeursRepository, PgSysParamsValeursRepository } from './infrastructure/persistence/sys-params-valeurs.repository';
import { SysParamsValeursController } from './presentation/http/sys-params-valeurs.controller';
import { DefinitionsParametresPort } from './application/ports/definitions-parametres.port';
import { DefinitionsParametresSansBase, DefinitionsParametresSurBase } from './infrastructure/persistence/definitions-parametres.adapter';
import { RecalculDesStocksService } from './application/recalcul-des-stocks.service';
import { InventairesPort } from './application/ports/inventaires.port';
import { InventairesEnMemoire, InventairesSurBase } from './infrastructure/persistence/inventaires.adapter';
import { RecalculDesStocksController } from './presentation/http/recalcul-des-stocks.controller';

/**
 * L16 — Stocks et cuverie.
 * Écrans d'origine : Recalcul des stocks, Fiche compteur alcoolique, Fiche cuve, Fiche dépôt, Fiche unité de stockage, Liste des compteurs alcooliques, Liste des cuves, Liste des dépôts, Liste des stocks de produit, Liste des unités de stockages.
 * Les listes et fiches lisent et écrivent par les ressources de leurs modules propriétaires (DEC-17, CONTRAT.md).
 */
@Module({
  controllers: [SysParamsValeursController, RecalculDesStocksController],
  providers: [
    SysParamsValeursService,
    {
      provide: SysParamsValeursRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): SysParamsValeursRepository => (hasDatabase() ? new PgSysParamsValeursRepository() : new InMemorySysParamsValeursRepository()),
    },
    {
      provide: DefinitionsParametresPort,
      // SYS_PARAMS_DEFINITIONS lue sur la base (DEC-04) ; sans base, définitions non lisibles (contrôles non joués).
      useFactory: (): DefinitionsParametresPort => (hasDatabase() ? new DefinitionsParametresSurBase() : new DefinitionsParametresSansBase()),
    },
    {
      provide: ControleEcritureParametrePort,
      // Contrôles d'écriture du socle par son port « paramètres » ; provisoire jusqu'au contrôle seul de socle/public.
      inject: [ParametresPort],
      useFactory: (parametres: ParametresPort): ControleEcritureParametrePort => new ControleEcritureParLeSocle(parametres),
    },
    RecalculDesStocksService,
    {
      provide: InventairesPort,
      // OPERATIONS_ENTETES lue sur la base (DEC-04) ; sans base, aucun inventaire.
      useFactory: (): InventairesPort => (hasDatabase() ? new InventairesSurBase() : new InventairesEnMemoire()),
    },
    // Ports du socle : paramètres (contrôles d'écriture [COM-R127] à [COM-R138]).
    ...FOURNISSEURS_DU_SOCLE,
  ],
})
export class StocksEtCuverieModule {}
