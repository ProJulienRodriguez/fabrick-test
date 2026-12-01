import { Module } from '@nestjs/common';
import { hasDatabase } from '../../core/persistence/database';
import { SysParametresAffichagesService } from './application/sys-parametres-affichages.service';
import { SysParametresAffichagesRepository } from './application/ports/sys-parametres-affichages.repository';
import { InMemorySysParametresAffichagesRepository, PgSysParametresAffichagesRepository } from './infrastructure/persistence/sys-parametres-affichages.repository';
import { SysParametresAffichagesController } from './presentation/http/sys-parametres-affichages.controller';
import { ValidationFiltrePort } from './application/ports/validation-filtre.port';
import { ValidationFiltreSurTable } from './infrastructure/validation-filtre-provisoire';
import { TestFiltrePort } from '../../core/persistence/test-filtre';
import { ColonnesSansBase, ColonnesSurBase } from '../../core/persistence/traduction-filtre';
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
import { env } from '../../core/config/env';
import { EmpreinteMotDePassePort } from '../../core/securite/empreinte-mot-de-passe';
import { FOURNISSEURS_DU_SOCLE } from '../../core/socle/fournisseurs';
import { JournalPort } from '../../core/socle/ports-du-socle';
import { ClockPort } from '../../core/time/clock';
import { FinDeCampagneService } from './application/fin-de-campagne.service';
import { AutorisationPort } from './application/ports/autorisation.port';
import { ClotureCampagnePort } from './application/ports/cloture-campagne.port';
import { DefinitionsParametresPort } from './application/ports/definitions-parametres.port';
import { REGLAGES_FIN_DE_CAMPAGNE, REGLAGES_FIN_DE_CAMPAGNE_EXPLOITATION } from './application/reglages-fin-de-campagne';
import { AutorisationParNiveaux } from './infrastructure/autorisation-par-niveaux';
import { ClotureCampagneNonLivree } from './infrastructure/cloture-campagne-provisoire';
import { DefinitionsParametresEnMemoire, DefinitionsParametresSurBase } from './infrastructure/definitions-parametres';
import { FinDeCampagneController } from './presentation/http/fin-de-campagne.controller';
import { CircuitDocumentaireService } from './application/circuit-documentaire.service';
import {
  GedAutorisationUtilisateurRepository,
  GedCircuitRepository,
  GedDocRepository,
  GedObjetRepository,
} from './application/ports/ged.repository';
import { ReferentielGedPort } from './application/ports/referentiel-ged.port';
import { REGLAGES_GED, REGLAGES_GED_EXPLOITATION } from './application/reglages-ged';
import {
  InMemoryGedAutorisationUtilisateurRepository,
  InMemoryGedCircuitRepository,
  InMemoryGedDocRepository,
  InMemoryGedObjetRepository,
  PgGedAutorisationUtilisateurRepository,
  PgGedCircuitRepository,
  PgGedDocRepository,
  PgGedObjetRepository,
} from './infrastructure/persistence/ged.repository';
import { ReferentielGedProvisoire } from './infrastructure/referentiel-ged-provisoire';
import { CircuitDocumentaireController, DocumentGedController } from './presentation/http/circuit-documentaire.controller';

/**
 * L0 — Socle.
 * Écrans d'origine : information, Ré-indexation des tables de la base de données, Jauge, Détail des messages, Entrée, Patience, Ecran Principal, Saisie de texte, Restauration des paramètres par défaut d'affichage, WinDevDialogBox, WinDevMessageBox, 1MDP_T0, Téléchargement d'une mise à jour, Téléchargement d'une mise à jour, Paramétrage des notifications de mise à jour, Befor_MAJ.WinDevDialogBox, Befor_MAJ.WinDevMessageBox, Apropos, A propos..., Composant_Champs_Complementaires.WinDevDialogBox, Composant_Champs_Complementaires.WinDevMessageBox, Menu de la facturation électronique, Composant_DematFacture.fen_jauge, Composant jauge, Composant jauge jauge libre, Composant_Jauge.WinDevDialogBox, Composant_Jauge.WinDevMessageBox, Composant_JournalDeBord.WinDevDialogBox, Composant_JournalDeBord.WinDevMessageBox, Composant_MAJ_Rapide.WinDevDialogBox, Composant_MAJ_Rapide.WinDevMessageBox, Progression de la mise à jour..., Composant majbase terminaison, Composant_MAJBASE.WinDevDialogBox, Composant_MAJBASE.WinDevMessageBox, Message, Composant_Modification_Directe.WinDevDialogBox, Composant_Modification_Directe.WinDevMessageBox, Composant_Parametres.WinDevDialogBox, Composant_Parametres.WinDevMessageBox, Composant_Pieces_Jointes.WinDevDialogBox, Composant_Pieces_Jointes.WinDevMessageBox, Liste des processus de la base de données, Protection RGPD des exports et des éditions, Demande validation administrateur, Sauvegardes/Restaurations, Composant_SauvegardeRestauration.WinDevMessageBox, test, Secu_Wait, Logiciels ICS : Saisie d'un code d'activation, Gestion des paramètres de sécurité, Détail de la Licence, Composant_Securite.WinDevDialogBox, Composant_Securite.WinDevMessageBox, XLS->GRANIT, Titre de la fenêtre, Gestion code activation, Logiciel Interne "GRANIT", Sélection de clients, Composant_Selection.WinDevDialogBox, Composant_Selection.WinDevMessageBox, Exécutable Composant_SEPA, Diagramme, Éditeur HTML, Éditeur HTML pour les emails, Éditeur d'image, Lecteur PDF, Tableur, Traitement de texte, Affichage, Affichage, Affichage, Affichage, Affichage, Affichage, Trier sur, Table, Table libre, Table sql, Table sql libre, Composant_Table.WinDevDialogBox, Composant_Table.WinDevMessageBox, Connexion au serveur de données, ComposantConnexionMySQL.WinDevDialogBox, ComposantConnexionMySQL.WinDevMessageBox, ComposantDTI.WinDevDialogBox, ComposantDTI.WinDevMessageBox, Envoie du rapport d'erreur, Erreur détectée, Erreur détectée, ComposantUtilisateur.WinDevDialogBox, ComposantUtilisateur.WinDevMessageBox, Circuit du document, Boîte à documents, Explorer ..., Liste des documents attachés, Paramétrage des utilisateurs, Rechercher..., Scanner un fichier, Tab circuit doc, FenCalendrier, Agate.WinDevDialogBox, Agate.WinDevMessageBox, Trace, select_base.
 */
@Module({
  controllers: [
    SysParametresAffichagesController,
    SysParametresAffichagesDefautController,
    FinDeCampagneController,
    CircuitDocumentaireController,
    DocumentGedController,
    SocieteController,
    PrefacturesEntetesController,
    PaysController,
  ],
  providers: [
    ...FOURNISSEURS_DU_SOCLE,
    FinDeCampagneService,
    { provide: REGLAGES_FIN_DE_CAMPAGNE, useValue: REGLAGES_FIN_DE_CAMPAGNE_EXPLOITATION },
    {
      provide: DefinitionsParametresPort,
      useFactory: (): DefinitionsParametresPort => (hasDatabase() ? new DefinitionsParametresSurBase() : new DefinitionsParametresEnMemoire()),
    },
    {
      provide: AutorisationPort,
      useFactory: (empreintes: EmpreinteMotDePassePort, horloge: ClockPort): AutorisationPort =>
        new AutorisationParNiveaux(env.autorisation, empreintes, horloge),
      inject: [EmpreinteMotDePassePort, ClockPort],
    },
    {
      provide: ClotureCampagnePort,
      // À reprendre : adaptateur provisoire, remplacé par la surface public/ du lot L16.
      useFactory: (journal: JournalPort): ClotureCampagnePort => new ClotureCampagneNonLivree(journal),
      inject: [JournalPort],
    },
    // Circuit documentaire (Tab circuit doc, Circuit du document) : tables GED_* demandées au lead back (schema.sql).
    CircuitDocumentaireService,
    { provide: REGLAGES_GED, useValue: REGLAGES_GED_EXPLOITATION },
    // À reprendre : référentiel provisoire (tTabTypesDocs, tTabUtilisateurs, tTabServices, gbSuperviseur inconnus).
    { provide: ReferentielGedPort, useFactory: (): ReferentielGedPort => new ReferentielGedProvisoire() },
    {
      provide: GedCircuitRepository,
      useFactory: (): GedCircuitRepository => (hasDatabase() ? new PgGedCircuitRepository() : new InMemoryGedCircuitRepository()),
    },
    {
      provide: GedObjetRepository,
      useFactory: (): GedObjetRepository => (hasDatabase() ? new PgGedObjetRepository() : new InMemoryGedObjetRepository()),
    },
    {
      provide: GedDocRepository,
      useFactory: (): GedDocRepository => (hasDatabase() ? new PgGedDocRepository() : new InMemoryGedDocRepository()),
    },
    {
      provide: GedAutorisationUtilisateurRepository,
      useFactory: (): GedAutorisationUtilisateurRepository =>
        hasDatabase() ? new PgGedAutorisationUtilisateurRepository() : new InMemoryGedAutorisationUtilisateurRepository(),
    },
    SysParametresAffichagesService,
    // [COM-R325] Test du filtre : traduction sur les colonnes de la table liée (base si DATABASE_URL, liste indisponible sinon), puis TestFiltrePort.
    {
      provide: ValidationFiltrePort,
      useFactory: (test: TestFiltrePort): ValidationFiltrePort =>
        new ValidationFiltreSurTable(hasDatabase() ? new ColonnesSurBase() : new ColonnesSansBase(), test),
      inject: [TestFiltrePort],
    },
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
