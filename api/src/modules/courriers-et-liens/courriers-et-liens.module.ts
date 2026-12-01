import { Module } from '@nestjs/common';
import { hasDatabase } from '../../core/persistence/database';
import { EmailingDetailService } from './application/emailing-detail.service';
import { EmailingDetailRepository } from './application/ports/emailing-detail.repository';
import { InMemoryEmailingDetailRepository, PgEmailingDetailRepository } from './infrastructure/persistence/emailing-detail.repository';
import { EmailingDetailController } from './presentation/http/emailing-detail.controller';
import { EmailingEnteteService } from './application/emailing-entete.service';
import { EmailingEnteteRepository } from './application/ports/emailing-entete.repository';
import { InMemoryEmailingEnteteRepository, PgEmailingEnteteRepository } from './infrastructure/persistence/emailing-entete.repository';
import { EmailingEnteteController } from './presentation/http/emailing-entete.controller';
import { EmailEditonService } from './application/email-editon.service';
import { EmailEditonRepository } from './application/ports/email-editon.repository';
import { InMemoryEmailEditonRepository, PgEmailEditonRepository } from './infrastructure/persistence/email-editon.repository';
import { EmailEditonController } from './presentation/http/email-editon.controller';
import { FOURNISSEURS_DU_SOCLE } from '../../core/socle/fournisseurs';
import { EnvoiEmailingService } from './application/envoi-emailing.service';
import { CourrielPort } from './application/ports/courriel.port';
import { CourrielNonBranche } from './infrastructure/courriel/courriel.adaptateurs';
import { EnvoiEmailingController } from './presentation/http/envoi-emailing.controller';
import { AmorcageJeuEssaiRecette, JEU_ESSAI_EN_MEMOIRE } from './infrastructure/recette/amorcage-jeu-essai';

/**
 * L9 — Courriers et liens.
 * Écrans d'origine : Préparation d'un E-Mail, Liens internet, Fiche envoi de courriel, Lien Internet, Fiche texte courrier, Liste des envois de courriels, Liste des liens internets, Listes des textes courriers.
 */
@Module({
  // EnvoiEmailingController avant EmailingEnteteController : GET /emailing_entete/mode-envoi avant GET /emailing_entete/:id.
  controllers: [EnvoiEmailingController, EmailingDetailController, EmailingEnteteController, EmailEditonController],
  providers: [
    ...FOURNISSEURS_DU_SOCLE,
    EnvoiEmailingService,
    // Port « courriel » (DEC-42) : aucun adaptateur d'envoi fourni par le cœur commun pour l'instant → refus 501.
    // La doublure CourrielEnMemoire (aucun envoi réel) sert aux tests ; son branchement en recette attend le lead back.
    { provide: CourrielPort, useFactory: (): CourrielPort => new CourrielNonBranche() },
    EmailingDetailService,
    {
      provide: EmailingDetailRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): EmailingDetailRepository => (hasDatabase() ? new PgEmailingDetailRepository() : new InMemoryEmailingDetailRepository()),
    },
    EmailingEnteteService,
    {
      provide: EmailingEnteteRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): EmailingEnteteRepository => (hasDatabase() ? new PgEmailingEnteteRepository() : new InMemoryEmailingEnteteRepository()),
    },
    {
      // Jeu d'essai des envois amorcé en mémoire seulement (API sans base) ; avec une base, rien n'est amorcé :
      // c'est database/jeu-essai/courriers-et-liens.sql qui est chargé. Même mécanisme que dialogues-communs.
      provide: JEU_ESSAI_EN_MEMOIRE,
      useFactory: (): boolean => !hasDatabase(),
    },
    AmorcageJeuEssaiRecette,
    EmailEditonService,
    {
      provide: EmailEditonRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): EmailEditonRepository => (hasDatabase() ? new PgEmailEditonRepository() : new InMemoryEmailEditonRepository()),
    }
  ],
})
export class CourriersEtLiensModule {}
