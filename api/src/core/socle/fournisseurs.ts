import type { Provider } from '@nestjs/common';
import { env } from '../config/env';
import { IdentifiantsAleatoires, IdentifiantsPort } from '../ids/identifiants';
import { hasDatabase } from '../persistence/database';
import { TestFiltrePort, TestFiltreSansBase, TestFiltreSurBase } from '../persistence/test-filtre';
import { TransactionSurBase } from '../persistence/transaction-pg';
import { TransactionEnMemoire, TransactionPort } from '../persistence/unite-de-travail';
import { VerrouEnMemoire, VerrouPort, VerrouSurBase } from '../persistence/verrou';
import { AutorisationParNiveaux, AutorisationPort } from '../securite/autorisation';
import { CoffreEnMemoire, CoffreNonBranche, CoffrePort } from '../securite/coffre';
import { EmpreinteMotDePassePort, EmpreinteScrypt } from '../securite/empreinte-mot-de-passe';
import { SessionsEnMemoire, SessionsPort } from '../securite/sessions';
import { ClockPort, horlogeDuSocle } from '../time/clock';
import { CourrielEnMemoire, CourrielPort } from '../courriel/courriel';
import { CourrielSmtp } from '../courriel/courriel-smtp';
import { LectureClasseurPort, LectureClasseurXlsx } from '../fichiers/lecture-classeur';
import { ChampsComplementairesListe, ChampsComplementairesPort } from './champs-complementaires';
import { ModulesActifsPort, ModulesActifsRegles } from './modules-actifs';
import { ParametresDeRecette } from './parametres-recette';
import {
  JournalEnMemoire,
  JournalPort,
  JournalSurBase,
  NumerotationNonBranchee,
  NumerotationPort,
  NumerotationSurBase,
  ParametresNonBranches,
  ParametresPort,
  ParametresSurBase,
} from './ports-du-socle';

/*
 * Ports du socle, une seule instance pour tout le processus (les sessions ouvertes par la
 * connexion sont vues par les autres modules). Un module les reçoit en ajoutant
 * `...FOURNISSEURS_DU_SOCLE` à ses `providers`, puis les injecte par leur classe abstraite.
 */
const instances = new Map<unknown, unknown>();

function unique<T>(port: abstract new (...args: never[]) => T, fabrique: () => T): T {
  if (!instances.has(port)) instances.set(port, fabrique());
  return instances.get(port) as T;
}

const horloge = (): ClockPort => unique(ClockPort, () => horlogeDuSocle(env.dateRecette));
const identifiants = (): IdentifiantsPort => unique(IdentifiantsPort, () => new IdentifiantsAleatoires());
const empreintes = (): EmpreinteMotDePassePort => unique(EmpreinteMotDePassePort, () => new EmpreinteScrypt());
// PostgreSQL si DATABASE_URL est défini (mêmes dépôts que les modules), en mémoire sinon.
const transaction = (): TransactionPort =>
  unique(TransactionPort, () => (hasDatabase() ? new TransactionSurBase() : new TransactionEnMemoire()));
const coffre = (): CoffrePort => unique(CoffrePort, () => (env.coffre.doublure ? new CoffreEnMemoire() : new CoffreNonBranche()));
const parametres = (): ParametresPort => unique(ParametresPort, parametresSansOuAvecBase);

/** Adaptateur du port « courriel » (DEC-42) : doublure sans envoi réel si COURRIEL_DOUBLURE (recette), SMTP sinon. */
export function courrielSelonReglage(doublure = env.courriel.doublure): CourrielPort {
  return doublure ? new CourrielEnMemoire() : new CourrielSmtp(parametres(), coffre(), horloge());
}

/** Adaptateur du port « paramètres » : base, sinon doublure de recette (PARAMETRES_DOUBLURE), sinon non branché. */
export function parametresSansOuAvecBase(base = hasDatabase(), doublure = env.parametres.doublure): ParametresPort {
  if (base) return new ParametresSurBase();
  return doublure ? new ParametresDeRecette() : new ParametresNonBranches();
}

/** Fournisseurs Nest des ports du socle : horloge, identifiants, empreintes, sessions, coffre, courriel, autorisation, journal, paramètres, numérotation, transaction, verrou nommé, test de filtre, modules actifs, champs complémentaires, lecture de classeurs. */
export const FOURNISSEURS_DU_SOCLE: Provider[] = [
  // Lecture des classeurs téléversés (DEC-37) : .xlsx lu côté serveur sans dépendance ; .xls refusé (501).
  { provide: LectureClasseurPort, useFactory: () => unique(LectureClasseurPort, () => new LectureClasseurXlsx()) },
  // HBloqueFichier / HDébloqueFichier : verrou consultatif PostgreSQL si DATABASE_URL est défini, en mémoire (une instance) sinon.
  { provide: VerrouPort, useFactory: () => unique(VerrouPort, () => (hasDatabase() ? new VerrouSurBase() : new VerrouEnMemoire())) },
  // tListeTablePossedantChampComplementaire (DEC-29, [COM-R113]) : contenu d'origine non fourni, liste vide.
  { provide: ChampsComplementairesPort, useFactory: () => unique(ChampsComplementairesPort, () => new ChampsComplementairesListe()) },
  // Module_Actif : liste réglée dans env.modulesActifs (MODULES_ACTIFS), aucun module actif sans réglage.
  { provide: ModulesActifsPort, useFactory: () => unique(ModulesActifsPort, () => new ModulesActifsRegles(env.modulesActifs)) },
  { provide: ClockPort, useFactory: horloge },
  { provide: TransactionPort, useFactory: transaction },
  { provide: IdentifiantsPort, useFactory: identifiants },
  { provide: EmpreinteMotDePassePort, useFactory: empreintes },
  // [COM-R6] Demande_Autorisation : tListeNiveau et mots de passe temporaires réglés dans env.autorisation.
  {
    provide: AutorisationPort,
    useFactory: () => unique(AutorisationPort, () => new AutorisationParNiveaux(env.autorisation, empreintes(), horloge())),
  },
  { provide: SessionsPort, useFactory: () => unique(SessionsPort, () => new SessionsEnMemoire(identifiants(), horloge())) },
  // Secrets de service (DEC-21, DEC-42) : doublure en mémoire si env.coffre.doublure (recette), non branché (501) sinon.
  { provide: CoffrePort, useFactory: coffre },
  // Envoi de courriel (DEC-42) : doublure si env.courriel.doublure (recette), SMTP (paramètres + coffre) sinon.
  { provide: CourrielPort, useFactory: () => unique(CourrielPort, () => courrielSelonReglage()) },
  {
    provide: JournalPort,
    // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
    useFactory: () => unique(JournalPort, () => (hasDatabase() ? new JournalSurBase(horloge()) : new JournalEnMemoire(horloge()))),
  },
  {
    provide: ParametresPort,
    // Définitions et valeurs (Parametre_Lit) lues, valeurs enregistrées dans SYS_PARAMS_VALEURS, si DATABASE_URL est défini.
    // Sans base : doublure de recette en lecture seule si env.parametres.doublure, non branchés (501) sinon.
    useFactory: parametres,
  },
  {
    provide: NumerotationPort,
    // Genere_Num_Operation sur COMPTEURS, dans la transaction du cœur, si DATABASE_URL est défini ; non branchée sinon.
    useFactory: () => unique(NumerotationPort, () => (hasDatabase() ? new NumerotationSurBase(transaction()) : new NumerotationNonBranchee())),
  },
  {
    provide: TestFiltrePort,
    // Équivalent de HFiltre : requête de test sur la base si DATABASE_URL est défini ; sans base, seule une condition vide est refusée.
    useFactory: () => unique(TestFiltrePort, () => (hasDatabase() ? new TestFiltreSurBase() : new TestFiltreSansBase())),
  },
];
