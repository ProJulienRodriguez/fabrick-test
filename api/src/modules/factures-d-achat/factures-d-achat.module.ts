import { Module } from '@nestjs/common';
import { env } from '../../core/config/env';
import { hasDatabase } from '../../core/persistence/database';
import { FOURNISSEURS_DU_SOCLE } from '../../core/socle/fournisseurs';
import { BannettesLocalesService } from './application/bannettes-locales.service';
import { ComptesFacturationService } from './application/comptes-facturation.service';
import { BannetteLocaleRepository } from './application/ports/bannette-locale.repository';
import { BeeFactPort } from './application/ports/bee-fact.port';
import { CompteFacturationRepository } from './application/ports/compte-facturation.repository';
import { TraitementFacturesService } from './application/traitement-factures.service';
import { BeeFactEnMemoire, BeeFactNonBranche } from './infrastructure/bee-fact/bee-fact.adapters';
import {
  InMemoryBannetteLocaleRepository,
  InMemoryCompteFacturationRepository,
  PgBannetteLocaleRepository,
  PgCompteFacturationRepository,
} from './infrastructure/persistence/comptes-et-bannettes.repository';
import { AmorcageJeuEssaiFacturesDAchat, BEE_FACT_JEU_ESSAI, JEU_ESSAI_EN_MEMOIRE } from './infrastructure/recette/jeu-essai';
import { BannettesLocalesController, ComptesFacturationController } from './presentation/http/comptes-facturation.controller';
import { FacturesDAchatController } from './presentation/http/factures-d-achat.controller';

/**
 * L13 — Factures d'achat.
 * Écrans d'origine : Traitement factures d'achat, Liste de comptes, Compte (fiche).
 */
@Module({
  controllers: [FacturesDAchatController, ComptesFacturationController, BannettesLocalesController],
  providers: [
    ...FOURNISSEURS_DU_SOCLE,
    TraitementFacturesService,
    ComptesFacturationService,
    BannettesLocalesService,
    // DF_COMPTE et DF_BANNETTE (tables demandées au lead back) : base si DATABASE_URL est défini, en mémoire sinon.
    {
      provide: CompteFacturationRepository,
      useFactory: (): CompteFacturationRepository => (hasDatabase() ? new PgCompteFacturationRepository() : new InMemoryCompteFacturationRepository()),
    },
    {
      provide: BannetteLocaleRepository,
      useFactory: (): BannetteLocaleRepository => (hasDatabase() ? new PgBannetteLocaleRepository() : new InMemoryBannetteLocaleRepository()),
    },
    {
      provide: BeeFactPort,
      // Facturation électronique (DEC-19) : adaptateur HTTP à fournir ; avec une base (production), refus 501 ;
      // sans base (démarrage en mémoire) ou avec BEEFACT_DOUBLURE=1 (recette seulement, api/database/recette.env),
      // doublure servie par le jeu d'essai fictif.
      useFactory: (): BeeFactPort =>
        env.beeFact.doublure || !hasDatabase() ? new BeeFactEnMemoire(BEE_FACT_JEU_ESSAI) : new BeeFactNonBranche(),
    },
    { provide: JEU_ESSAI_EN_MEMOIRE, useFactory: (): boolean => !hasDatabase() },
    AmorcageJeuEssaiFacturesDAchat,
  ],
})
export class FacturesDAchatModule {}
