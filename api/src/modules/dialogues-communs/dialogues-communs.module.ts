import { Module } from '@nestjs/common';
import { hasDatabase } from '../../core/persistence/database';
import { PiecesJointesService } from './application/pieces-jointes.service';
import { PiecesJointesRepository } from './application/ports/pieces-jointes.repository';
import { InMemoryPiecesJointesRepository, PgPiecesJointesRepository } from './infrastructure/persistence/pieces-jointes.repository';
import { PiecesJointesController } from './presentation/http/pieces-jointes.controller';
import { ApporteursService } from './application/apporteurs.service';
import { ApporteursRepository } from './application/ports/apporteurs.repository';
import { InMemoryApporteursRepository, PgApporteursRepository } from './infrastructure/persistence/apporteurs.repository';
import { ApporteursController } from './presentation/http/apporteurs.controller';
import { DeclarationRecolteService } from './application/declaration-recolte.service';
import { DeclarationRecolteRepository } from './application/ports/declaration-recolte.repository';
import { InMemoryDeclarationRecolteRepository, PgDeclarationRecolteRepository } from './infrastructure/persistence/declaration-recolte.repository';
import { DeclarationRecolteController } from './presentation/http/declaration-recolte.controller';
import { BasePaiementCollecteService } from './application/base-paiement-collecte.service';
import { BasePaiementCollecteRepository } from './application/ports/base-paiement-collecte.repository';
import { InMemoryBasePaiementCollecteRepository, PgBasePaiementCollecteRepository } from './infrastructure/persistence/base-paiement-collecte.repository';
import { BasePaiementCollecteController } from './presentation/http/base-paiement-collecte.controller';
import { Sv8VolumeService } from './application/sv8-volume.service';
import { Sv8VolumeRepository } from './application/ports/sv8-volume.repository';
import { InMemorySv8VolumeRepository, PgSv8VolumeRepository } from './infrastructure/persistence/sv8-volume.repository';
import { Sv8VolumeController } from './presentation/http/sv8-volume.controller';

/**
 * L20 — Dialogues communs.
 * Écrans d'origine : FEN_HISTOVERSION, Fen_Selection_AAAAMM, PopupFenMDI, PopupFenModeMDI, Wgt_Bouton, ZI_APPORTEURS_CONTACT, ZI_COLLECTE, ZI_DR_SV8, Composant_Champs_Complementaires.Fen_Calendrier, Composant_Champs_Complementaires.Fen_Choix_Param, Fen_Complements_Saisie, Fen_Complements_Saisie_Selection, FENACHAT_Liste_Fournisseurs, FENACHAT_Popup_CDV_Bannette, FENACHAT_Popup_CDV_Facture, FENANNU_Liste_Adress, FEN_Popup_Combo_Selection_Multiple_jeton, Fen_ResultatSelect, Composant_Parametres.Fen_Calendrier, Fen_Choix_Imprimante, Composant_Parametres.Fen_Choix_Param, Fen_Detail_Param, Fen_Interne_Gestion_Pieces_Jointes, FEN_selection, FI_Selection, Fen_Selection_Tables_Lies, Composant_Selection.Fen_Calendrier, FenCedex, Fen_Popup, Fen_Popup_MultiSel.
 */
@Module({
  controllers: [PiecesJointesController, ApporteursController, DeclarationRecolteController, BasePaiementCollecteController, Sv8VolumeController],
  providers: [
    PiecesJointesService,
    {
      provide: PiecesJointesRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): PiecesJointesRepository => (hasDatabase() ? new PgPiecesJointesRepository() : new InMemoryPiecesJointesRepository()),
    },
    ApporteursService,
    {
      provide: ApporteursRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): ApporteursRepository => (hasDatabase() ? new PgApporteursRepository() : new InMemoryApporteursRepository()),
    },
    DeclarationRecolteService,
    {
      provide: DeclarationRecolteRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): DeclarationRecolteRepository => (hasDatabase() ? new PgDeclarationRecolteRepository() : new InMemoryDeclarationRecolteRepository()),
    },
    BasePaiementCollecteService,
    {
      provide: BasePaiementCollecteRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): BasePaiementCollecteRepository => (hasDatabase() ? new PgBasePaiementCollecteRepository() : new InMemoryBasePaiementCollecteRepository()),
    },
    Sv8VolumeService,
    {
      provide: Sv8VolumeRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): Sv8VolumeRepository => (hasDatabase() ? new PgSv8VolumeRepository() : new InMemorySv8VolumeRepository()),
    }
  ],
})
export class DialoguesCommunsModule {}
