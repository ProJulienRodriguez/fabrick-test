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

/**
 * L9 — Courriers et liens.
 * Écrans d'origine : FEN_RedactionEMail, FEN_lien_internet, Fiche_EMAILING_ENTETE, Fiche_LIEN_INTERNET, Fiche_TEXTE_COURRIER, Table_EMAILING_ENTETE, Table_LIEN_INTERNET, Table_TEXTE_COURRIER.
 */
@Module({
  controllers: [EmailingDetailController, EmailingEnteteController, EmailEditonController],
  providers: [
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
    EmailEditonService,
    {
      provide: EmailEditonRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): EmailEditonRepository => (hasDatabase() ? new PgEmailEditonRepository() : new InMemoryEmailEditonRepository()),
    }
  ],
})
export class CourriersEtLiensModule {}
