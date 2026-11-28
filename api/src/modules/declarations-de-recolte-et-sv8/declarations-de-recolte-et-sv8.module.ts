import { Module } from '@nestjs/common';
import { hasDatabase } from '../../core/persistence/database';
import { AlcoolObtenuService } from './application/alcool-obtenu.service';
import { AlcoolObtenuRepository } from './application/ports/alcool-obtenu.repository';
import { InMemoryAlcoolObtenuRepository, PgAlcoolObtenuRepository } from './infrastructure/persistence/alcool-obtenu.repository';
import { AlcoolObtenuController } from './presentation/http/alcool-obtenu.controller';
import { ApportTransfertRepartitionService } from './application/apport-transfert-repartition.service';
import { ApportTransfertRepartitionRepository } from './application/ports/apport-transfert-repartition.repository';
import { InMemoryApportTransfertRepartitionRepository, PgApportTransfertRepartitionRepository } from './infrastructure/persistence/apport-transfert-repartition.repository';
import { ApportTransfertRepartitionController } from './presentation/http/apport-transfert-repartition.controller';

/**
 * L10 — Déclarations de récolte et SV8.
 * Écrans d'origine : FEN_AjustementObtenu_SV8, FEN_ApurSV8_ModifTransfert, Fen_ApurementSV8, Fiche_DECLARATION_RECOLTE, Fiche_SV8_PRODUIT, Fiche_SV8_VOLUME, TABLE_DECLARATION_RECOLTE_SV8_SAISIE_MASSE, Table_DECLARATION_RECOLTE, Table_SV8_PRODUIT, Table_SV8_VOLUME.
 */
@Module({
  controllers: [AlcoolObtenuController, ApportTransfertRepartitionController],
  providers: [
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
    }
  ],
})
export class DeclarationsDeRecolteEtSv8Module {}
