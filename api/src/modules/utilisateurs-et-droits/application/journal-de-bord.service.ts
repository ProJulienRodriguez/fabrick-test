import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { JournalDeBord } from '../domain/journal-de-bord';
import { verifierActionObligatoire } from '../domain/rules/journal-de-bord';
import { JournalDeBordRepository } from './ports/journal-de-bord.repository';

/**
 * Cas d'usage de la ressource JOURNAL_DE_BORD. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 *
 * Les écrans qui inscrivent une action au journal (Action_Ponctuelle) passent par le port « journal » du socle
 * (JournalPort, DEC-13), pas par cette ressource.
 */
@Injectable()
export class JournalDeBordService {
  constructor(private readonly repository: JournalDeBordRepository) {}

  list(): Promise<JournalDeBord[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<JournalDeBord> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `JOURNAL_DE_BORD ${id} introuvable`);
    return row;
  }

  async create(input: Partial<JournalDeBord>): Promise<JournalDeBord> {
    // Règles d'origine relevées sur les écrans :
    // - [PAR-R7] Ligne de journal de bord › Valider : si bCreation ET Libelle_Action = "" → « Action obligatoire » : traduite.
    // - [COM-R278] Ligne de journal de bord › Valider : si :nModeSourceDeDonnees <> hModifieFichier → « SQLInterface Source
    //   de données [:sAlias] ouverte en lecture seule ! … ». À reprendre : mode d'ouverture de la source de données de
    //   l'écran (SQLInterface, mécanique WinDev), inconnu de l'API ; aucun équivalent sans inventer une règle.
    // - Contrôles de lecture et d'écriture d'un paramètre (Composant_Parametres) : aucune opération du lot ne lit ni
    //   n'écrit de paramètre (le réglage AUTORISATION_MDP_TEMPORAIRES du verrouillage est un réglage d'exploitation lu par
    //   core/config/env.ts, pas un paramètre de SYS_PARAMS_VALEURS). Ces règles ne sont donc pas recopiées ici (DEC-13) :
    //   - [COM-R3] portée par le socle : socle/domain/rules/parametre-famille-clef.ts, testée : socle/domain/rules/parametre-famille-clef.spec.ts
    //   - [COM-R4] portée par le socle : socle/domain/rules/parametre-famille-clef.ts, testée : socle/domain/rules/parametre-famille-clef.spec.ts
    //   - [COM-R5] portée par le socle : socle/domain/rules/parametre-famille-clef.ts, testée : socle/domain/rules/parametre-famille-clef.spec.ts
    //   - [COM-R7] portée par le socle : socle/domain/rules/parametre-famille-clef.ts, testée : socle/domain/rules/parametre-famille-clef.spec.ts
    //   - [COM-R127] portée par le socle : socle/domain/rules/parametre-ecriture.ts (appliquée par socle/public/ecriture-parametre.ts), testée : socle/domain/rules/parametre-ecriture.spec.ts
    //   - [COM-R128] portée par le socle : socle/domain/rules/parametre-ecriture.ts (appliquée par socle/public/ecriture-parametre.ts), testée : socle/domain/rules/parametre-ecriture.spec.ts
    //   - [COM-R129] portée par le socle : socle/domain/rules/parametre-ecriture.ts (appliquée par socle/public/ecriture-parametre.ts), testée : socle/domain/rules/parametre-ecriture.spec.ts
    //   - [COM-R130] portée par le socle : socle/domain/rules/parametre-ecriture.ts (appliquée par socle/public/ecriture-parametre.ts), testée : socle/domain/rules/parametre-ecriture.spec.ts et socle/public/ecriture-parametre.spec.ts
    //   - [COM-R131] portée par le socle : socle/domain/rules/parametre-ecriture.ts (appliquée par socle/public/ecriture-parametre.ts), testée : socle/domain/rules/parametre-ecriture.spec.ts et socle/public/ecriture-parametre.spec.ts
    //   - [COM-R132] portée par le socle : socle/domain/rules/parametre-ecriture.ts (appliquée par socle/public/ecriture-parametre.ts), testée : socle/domain/rules/parametre-ecriture.spec.ts
    //   - [COM-R133] portée par le socle : socle/domain/rules/parametre-ecriture.ts (appliquée par socle/public/ecriture-parametre.ts), testée : socle/domain/rules/parametre-ecriture.spec.ts
    //   - [COM-R134] portée par le socle : socle/domain/rules/parametre-ecriture.ts (appliquée par socle/public/ecriture-parametre.ts), testée : socle/domain/rules/parametre-ecriture.spec.ts
    //   - [COM-R135] portée par le socle : socle/domain/rules/parametre-ecriture.ts (appliquée par socle/public/ecriture-parametre.ts), testée : socle/domain/rules/parametre-ecriture.spec.ts
    //   - [COM-R136] portée par le socle : socle/domain/rules/parametre-ecriture.ts (appliquée par socle/public/ecriture-parametre.ts), testée : socle/domain/rules/parametre-ecriture.spec.ts
    //   - [COM-R137] portée par le socle : socle/domain/rules/parametre-ecriture.ts (appliquée par socle/public/ecriture-parametre.ts), testée : socle/domain/rules/parametre-ecriture.spec.ts
    //   - [COM-R138] portée par le socle : socle/domain/rules/parametre-ecriture.ts (appliquée par socle/public/ecriture-parametre.ts), testée : socle/domain/rules/parametre-ecriture.spec.ts
    // - Répartition Cave-groupement › Valider : règles du traitement de répartition des apports (il journalise par le port
    //   « journal » du socle, DEC-13), sans condition ni message dans docs/specs ou docs/origine de ce lot ; portées par le
    //   lot L15 Apports, où elles sont citées (apports/application/apports.service.ts), à coder et tester par ce lot :
    //   - [APP-R46] autre lot (L15) : FeuxTricolores.Controle_Feux(Vrai, Faux) ; citée dans apports/application/apports.service.ts
    //   - [APP-R47] autre lot (L15) : Dialogue de confirmation de la génération des répartitions ; citée dans apports/application/apports.service.ts
    //   - [APP-R48] autre lot (L15) : HErreurBlocage / verrouillage des apports ; citée dans apports/application/apports.service.ts
    //   - [APP-R49] autre lot (L15) : Verifier_Groupe_Sans_FrAgri et ZRechercheAvecBlocage ; citée dans apports/application/apports.service.ts
    //   - [COM-R11] autre lot (L15) : WL.Henregistre(Fichier) ; citée dans apports/application/apports.service.ts
    //   - [COM-R12] autre lot (L15) : Procedures_Globales_ClientX.ZRechercheAvecBlocage ; citée dans apports/application/apports.service.ts
    //   - [COM-R41] autre lot (L15, aussi citée par L5) : RejetFin de la classe de rejet ; citée dans apports/application/apports.service.ts
    //     et apporteurs/application/cccavet4.service.ts
    verifierActionObligatoire(true, input.Libelle_Action);
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<JournalDeBord>): Promise<JournalDeBord> {
    // Règles d'origine relevées sur les écrans :
    // - [PAR-R7] ne vaut qu'en création (bCreation) : une modification n'est pas contrôlée.
    // - [COM-R278] : même « À reprendre » qu'en création (mode d'ouverture de la source de données de l'écran).
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `JOURNAL_DE_BORD ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    // Règles d'origine relevées sur les écrans :
    // - [COM-R6] Ecran Principal › Purger le journal de bord : Demande_Autorisation → « Accès protégé niveau
    //   [nNiveauDemande] refusé. ». À reprendre : Menu.Menu_Purger_Journal_De_Bord est absent de docs/origine (DEC-11 :
    //   seul son appel à Demande_Autorisation est cité dans docs/origine/procedures.md l. 135) ;
    //   le niveau demandé et les lignes purgées sont inconnus, et la purge n'est pas la suppression d'une ligne.
    //   Le mécanisme (AutorisationPort) est prêt : la purge sera une opération dédiée une fois la procédure fournie.
    // - Enchaînement de l'écran principal avant la purge, sans rapport avec une ligne du journal (aucune condition de
    //   ces règles ne porte sur JOURNAL_DE_BORD ou SYS_CompteurJDB) :
    //   - [COM-R220] autre lot (L0 Socle, écran principal) : WCP2_Ecran:Affiche_Menu_Par_Module (n° de module hors 0..5) ;
    //     citée dans apporteurs/application/cccavet4.service.ts (L5).
    //   - [COM-R221] autre lot (L0 Socle, écran principal) : CMP_Securite.S__OuvrirUneApplication (Gestion_Granit) ;
    //     citée dans apporteurs/application/cccavet4.service.ts (L5).
    //   - [COM-R111] autre lot (L0 Socle, composant Sélection, DEC-10) : maSelection:Selectionner (Ouvre(Sélection, …)) ;
    //     citée dans apporteurs/application/cccavet4.service.ts (L5).
    //   - [COM-R222] hors périmètre (DECISIONS.md, « Périmètre du lot L0 » : règle de licence).
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `JOURNAL_DE_BORD ${id} introuvable`);
  }
}
