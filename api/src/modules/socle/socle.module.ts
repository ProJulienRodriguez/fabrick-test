import { Module } from '@nestjs/common';
import { hasDatabase } from '../../core/persistence/database';
import { SysParametresAffichagesService } from './application/sys-parametres-affichages.service';
import { SysParametresAffichagesRepository } from './application/ports/sys-parametres-affichages.repository';
import { InMemorySysParametresAffichagesRepository, PgSysParametresAffichagesRepository } from './infrastructure/persistence/sys-parametres-affichages.repository';
import { SysParametresAffichagesController } from './presentation/http/sys-parametres-affichages.controller';
import { SysParametresAffichagesDefautService } from './application/sys-parametres-affichages-defaut.service';
import { SysParametresAffichagesDefautRepository } from './application/ports/sys-parametres-affichages-defaut.repository';
import { InMemorySysParametresAffichagesDefautRepository, PgSysParametresAffichagesDefautRepository } from './infrastructure/persistence/sys-parametres-affichages-defaut.repository';
import { SysParametresAffichagesDefautController } from './presentation/http/sys-parametres-affichages-defaut.controller';
import { SocieteService } from './application/societe.service';
import { SocieteRepository } from './application/ports/societe.repository';
import { InMemorySocieteRepository, PgSocieteRepository } from './infrastructure/persistence/societe.repository';
import { SocieteController } from './presentation/http/societe.controller';
import { PrefacturesEntetesService } from './application/prefactures-entetes.service';
import { PrefacturesEntetesRepository } from './application/ports/prefactures-entetes.repository';
import { InMemoryPrefacturesEntetesRepository, PgPrefacturesEntetesRepository } from './infrastructure/persistence/prefactures-entetes.repository';
import { PrefacturesEntetesController } from './presentation/http/prefactures-entetes.controller';
import { PaysService } from './application/pays.service';
import { PaysRepository } from './application/ports/pays.repository';
import { InMemoryPaysRepository, PgPaysRepository } from './infrastructure/persistence/pays.repository';
import { PaysController } from './presentation/http/pays.controller';

/**
 * L0 — Socle.
 * Écrans d'origine : FEN_Information, FEN_Reindexe, FEN_jauge, Fen_DetailFeux, Fen_Entree, Fen_Patience, Fen_Principale, Fen_Saisie_Texte, RestaureAffich, WinDevDialogBox, WinDevMessageBox, 1MDP_T0, MAJ, MAJ_ICS, Param_Notif_Windows, Befor_MAJ.WinDevDialogBox, Befor_MAJ.WinDevMessageBox, FI_APropos, Fen_A_Propos, Composant_Champs_Complementaires.WinDevDialogBox, Composant_Champs_Complementaires.WinDevMessageBox, FEN_menu, Composant_DematFacture.fen_jauge, Composant_Jauge.FEN_jauge, FEN_jauge_Libre, Composant_Jauge.WinDevDialogBox, Composant_Jauge.WinDevMessageBox, Composant_JournalDeBord.WinDevDialogBox, Composant_JournalDeBord.WinDevMessageBox, Composant_MAJ_Rapide.WinDevDialogBox, Composant_MAJ_Rapide.WinDevMessageBox, Fen_Progression, Fen_Terminaison, Composant_MAJBASE.WinDevDialogBox, Composant_MAJBASE.WinDevMessageBox, FEN_AfficherMessage, Composant_Modification_Directe.WinDevDialogBox, Composant_Modification_Directe.WinDevMessageBox, Composant_Parametres.WinDevDialogBox, Composant_Parametres.WinDevMessageBox, Composant_Pieces_Jointes.WinDevDialogBox, Composant_Pieces_Jointes.WinDevMessageBox, Fen_Processus, Fen_Parametrage_Export_Edition, Fen_Validation_Admin, Fen_SauvegardeRestauration, Composant_SauvegardeRestauration.WinDevMessageBox, test, Secu_Wait, Secu_SaisieCode, Secu_parametres, Secu_Licence, Composant_Securite.WinDevDialogBox, Composant_Securite.WinDevMessageBox, Injection_XLS, Injection_XLS_2, CodeActivation, Premiere_old, Fen_Sel_Client, Composant_Selection.WinDevDialogBox, Composant_Selection.WinDevMessageBox, FEN_infos, Fen_Diagramme, Fen_EditeurHTML, Fen_EditeurHTML_MAIL, Fen_EditeurImage, Fen_PDF, Fen_Tableur, Fen_TraitementTexte, Fen_Affichage, Fen_Affichage_Champs, Fen_Affichage_Couleurs, Fen_Affichage_Filtres, Fen_Affichage_Hauteurs, Fen_Affichage_Regroupements, Fen_Affichage_Tries, Fen_Table, Fen_Table_Libre, Fen_Table_SQL, Fen_Table_SQL_Libre, Composant_Table.WinDevDialogBox, Composant_Table.WinDevMessageBox, Fen_Connexion, ComposantConnexionMySQL.WinDevDialogBox, ComposantConnexionMySQL.WinDevMessageBox, ComposantDTI.WinDevDialogBox, ComposantDTI.WinDevMessageBox, FEN_EnvoieRapport, FEN_Erreur, FenModif, ComposantUtilisateur.WinDevDialogBox, ComposantUtilisateur.WinDevMessageBox, CIRCUIT_fic, FEN_Corbeille_Numerique, FEN_Explorer, FEN_Liste_doc, FEN_PARAM_UTILISATEURS, FEN_Rechercher, FEN_Scan, FI_TAB_CIRCUIT_DOC, FenCalendrier, Agate.WinDevDialogBox, Agate.WinDevMessageBox, FEN_TraceComposant, select_base.
 */
@Module({
  controllers: [SysParametresAffichagesController, SysParametresAffichagesDefautController, SocieteController, PrefacturesEntetesController, PaysController],
  providers: [
    SysParametresAffichagesService,
    {
      provide: SysParametresAffichagesRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): SysParametresAffichagesRepository => (hasDatabase() ? new PgSysParametresAffichagesRepository() : new InMemorySysParametresAffichagesRepository()),
    },
    SysParametresAffichagesDefautService,
    {
      provide: SysParametresAffichagesDefautRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): SysParametresAffichagesDefautRepository => (hasDatabase() ? new PgSysParametresAffichagesDefautRepository() : new InMemorySysParametresAffichagesDefautRepository()),
    },
    SocieteService,
    {
      provide: SocieteRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): SocieteRepository => (hasDatabase() ? new PgSocieteRepository() : new InMemorySocieteRepository()),
    },
    PrefacturesEntetesService,
    {
      provide: PrefacturesEntetesRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): PrefacturesEntetesRepository => (hasDatabase() ? new PgPrefacturesEntetesRepository() : new InMemoryPrefacturesEntetesRepository()),
    },
    PaysService,
    {
      provide: PaysRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): PaysRepository => (hasDatabase() ? new PgPaysRepository() : new InMemoryPaysRepository()),
    }
  ],
})
export class SocleModule {}
