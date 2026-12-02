import { BusinessError } from '../errors/business-error';
import { refusDeLaBase } from '../persistence/refus-base';
import { executant } from '../persistence/transaction-pg';
import { retenirAvantEcriture, type TransactionPort } from '../persistence/unite-de-travail';
import type { ClockPort } from '../time/clock';
import {
  campagneCherchee,
  type DefinitionLue,
  utilisateursCherches,
  verifierFamilleEtClefLues,
  verifierParametreLuDefini,
} from './parametre-lit';

/*
 * Ports des services transverses du socle (DEC-13, ADR-02) : seuls rédacteurs de
 * SYS_PARAMS_VALEURS, JOURNAL_DE_BORD / SYS_CompteurJDB et COMPTEURS. Un module les reçoit par
 * FOURNISSEURS_DU_SOCLE (fournisseurs.ts) et n'écrit jamais ces tables lui-même.
 */

/** Une action inscrite au journal de bord (colonnes de JOURNAL_DE_BORD, database/schema.sql). */
export interface EntreeJournal {
  /** Libelle_Action (50 caractères). */
  action: string;
  /** Etape (1 caractère). */
  etape?: string;
  divers1?: string;
  divers2?: string;
  cheminAssocie?: string;
  commentaire?: string;
  /** Identifiant de l'utilisateur (16 caractères). */
  utilisateur?: string;
}

/** Port « journal » : inscrit une action au journal de bord. */
export abstract class JournalPort {
  abstract inscrire(entree: EntreeJournal): Promise<void>;
}

/** Définition d'un paramètre utile aux contrôles d'écriture (colonnes de SYS_PARAMS_DEFINITIONS). */
export interface DefinitionParametre {
  titre: string;
  /** Type_De_Valeur : « B » (booléen), « N » (numérique), « D » (date)… */
  typeDeValeur: string;
  nombreDecimale: number;
  borneMin: string;
  borneMax: string;
}

/** Valeur à écrire pour (famille, clé), pour l'utilisateur `login` s'il est connu. */
export interface EcritureParametre {
  famille: string;
  clef: string;
  valeur: string;
  login?: string;
}

/** Contrôle d'une écriture (règles du module propriétaire) : lève une BusinessError pour refuser, avant toute écriture. */
export type ControleEcritureParametre = (ecriture: EcritureParametre, definition: DefinitionParametre | undefined) => void;

/** Famille et clé d'une définition de paramètre (SYS_PARAMS_DEFINITIONS.Famille, .Clef). */
export interface FamilleEtClefParametre {
  famille: string;
  clef: string;
}

/** Messages de la cible, absents de l'origine : service du socle pas encore branché sur la base. */
export const MESSAGE_PARAMETRES_NON_BRANCHES = 'La lecture des paramètres n’est pas encore disponible.';
export const MESSAGE_ECRITURE_PARAMETRES_NON_BRANCHEE = 'L’écriture des paramètres n’est pas encore disponible.';

/** Port « paramètres » : valeur d'un paramètre désigné par sa famille et sa clé (SYS_PARAMS_DEFINITIONS). */
export abstract class ParametresPort {
  /** Définition de (famille, clé) dans SYS_PARAMS_DEFINITIONS, absente si le paramètre n'est pas défini. */
  abstract definition(famille: string, clef: string): Promise<DefinitionParametre | undefined>;

  /**
   * Contrôle seul d'une écriture : lit la définition et applique `controler` (le premier refus lève sa BusinessError),
   * sans rien enregistrer. Pour un module qui enregistre lui-même la ligne contrôlée (contrôles d'origine du socle :
   * socle/public/ecriture-parametre.ts, `controlerEcritureParametre`).
   */
  async controler(ecriture: EcritureParametre, controler: ControleEcritureParametre): Promise<void> {
    controler(ecriture, await this.definition(ecriture.famille, ecriture.clef));
  }

  /**
   * Écrit une valeur : lit la définition, applique `controler` (le premier refus arrête tout), puis enregistre.
   * Les contrôles d'origine ([COM-R127] à [COM-R138]) sont ceux du socle : socle/public/ecriture-parametre.ts.
   */
  async ecrire(ecriture: EcritureParametre, controler: ControleEcritureParametre): Promise<void> {
    await this.controler(ecriture, controler);
    await this.enregistrer(ecriture);
  }

  /**
   * Famille et clé de la définition d'identifiant IDSYS_PARAMS_DEFINITIONS, absentes si aucune définition ne le porte
   * (une ligne de SYS_PARAMS_VALEURS désigne sa définition par cet identifiant). Adaptateur qui ne la fournit pas : 501.
   */
  async familleEtClef(_idDefinition: number): Promise<FamilleEtClefParametre | undefined> {
    throw new BusinessError('not_implemented', MESSAGE_PARAMETRES_NON_BRANCHES);
  }

  /** Enregistrement d'une valeur déjà contrôlée (appelé par `ecrire` seulement). */
  protected abstract enregistrer(ecriture: EcritureParametre): Promise<void>;

  /**
   * Valeur du paramètre (famille, clé), pour l'utilisateur `login` de la session s'il est connu
   * (colonne SYS_PARAMS_VALEURS.Utilisateurs). Sur la base : Parametre_Lit (parametre-lit.ts, ParametresSurBase).
   */
  abstract lire(famille: string, clef: string, login?: string): Promise<string | undefined>;
  /** Est_Parametre_Valide (Composant_Parametres) : (famille, clé) figure-t-il dans SYS_PARAMS_DEFINITIONS ? */
  abstract estDefini(famille: string, clef: string): Promise<boolean>;
}

const cleDeParametre = (famille: string, clef: string): string => `${famille}\u0000${clef}`;

/** Est_Parametre_Valide sur la base : HLitRecherchePremier(SYS_PARAMS_DEFINITIONS, FamilleClef, [sFamille, sClef]). */
async function definiSurBase(famille: string, clef: string): Promise<boolean> {
  try {
    const resultat = await executant().query('SELECT 1 FROM "SYS_PARAMS_DEFINITIONS" WHERE "Famille" = $1 AND "Clef" = $2 LIMIT 1', [famille, clef]);
    return (resultat.rowCount ?? 0) > 0;
  } catch (erreur) {
    throw refusDeLaBase(erreur);
  }
}

interface LigneDefinition {
  Titre: string;
  Type_De_Valeur: string;
  Nombre_Decimale: number | string;
  Borne_Min: string;
  Borne_Max: string;
}

/** Définition sur la base : HLitRecherchePremier(SYS_PARAMS_DEFINITIONS, FamilleClef, [sFamille, sClef]). */
async function definitionSurBase(famille: string, clef: string): Promise<DefinitionParametre | undefined> {
  try {
    const resultat = await executant().query<LigneDefinition>(
      'SELECT "Titre", "Type_De_Valeur", "Nombre_Decimale", "Borne_Min", "Borne_Max" FROM "SYS_PARAMS_DEFINITIONS" ' +
        'WHERE "Famille" = $1 AND "Clef" = $2 LIMIT 1',
      [famille, clef],
    );
    const ligne = resultat.rows[0];
    if (!ligne) return undefined;
    return {
      titre: ligne.Titre,
      typeDeValeur: ligne.Type_De_Valeur,
      nombreDecimale: Number(ligne.Nombre_Decimale),
      borneMin: ligne.Borne_Min,
      borneMax: ligne.Borne_Max,
    };
  } catch (erreur) {
    throw refusDeLaBase(erreur);
  }
}

/** Famille et clé sur la base : SYS_PARAMS_DEFINITIONS par sa clé primaire IDSYS_PARAMS_DEFINITIONS. */
async function familleEtClefSurBase(idDefinition: number): Promise<FamilleEtClefParametre | undefined> {
  try {
    const resultat = await executant().query<{ Famille: string; Clef: string }>(
      'SELECT "Famille", "Clef" FROM "SYS_PARAMS_DEFINITIONS" WHERE "IDSYS_PARAMS_DEFINITIONS" = $1 LIMIT 1',
      [idDefinition],
    );
    const ligne = resultat.rows[0];
    return ligne ? { famille: ligne.Famille, clef: ligne.Clef } : undefined;
  } catch (erreur) {
    throw refusDeLaBase(erreur);
  }
}

interface LigneDefinitionLue {
  IDSYS_PARAMS_DEFINITIONS: number | string;
  Type_De_Parametre: string;
  Niveau_De_Deploiement: number | string;
  Valeur_Par_Defaut: string;
}

/** Parametre_Lit : HLitRecherchePremier(SYS_PARAMS_DEFINITIONS, FamilleClef, [sFamille, sClef]). */
async function definitionLue(famille: string, clef: string): Promise<DefinitionLue | undefined> {
  const resultat = await executant().query<LigneDefinitionLue>(
    'SELECT "IDSYS_PARAMS_DEFINITIONS", "Type_De_Parametre", "Niveau_De_Deploiement", "Valeur_Par_Defaut" FROM "SYS_PARAMS_DEFINITIONS" ' +
      'WHERE "Famille" = $1 AND "Clef" = $2 LIMIT 1',
    [famille, clef],
  );
  const ligne = resultat.rows[0];
  if (!ligne) return undefined;
  return {
    id: String(ligne.IDSYS_PARAMS_DEFINITIONS),
    typeDeParametre: ligne.Type_De_Parametre,
    niveauDeDeploiement: Number(ligne.Niveau_De_Deploiement),
    valeurParDefaut: ligne.Valeur_Par_Defaut,
  };
}

/**
 * Campagne en cours : Variables.nCampagneEnCours, posée à l'ouverture par HLitPremier(SOCIETE) puis
 * SOCIETE.CampagneEnCours (procedures-5.md l. 1185-1188, cité par web/src/pages/socle/model/campagne-en-cours.ts).
 * Déduction : la « première » société est celle de plus petit IdSocieteSoc. Aucune société : undefined.
 * Valeur rendue telle quelle, sans contrôle de format (hypothèse du référent, option (b) : une campagne qui n'a pas
 * 4 chiffres n'est pas corrigée ; l'interface laisse vide une date qui n'est pas AAAAMMJJ).
 */
async function campagneEnCoursSurBase(): Promise<number | undefined> {
  const resultat = await executant().query<{ CampagneEnCours: number | string | null }>(
    'SELECT "CampagneEnCours" FROM "SOCIETE" ORDER BY "IdSocieteSoc" LIMIT 1',
  );
  const valeur = resultat.rows[0]?.CampagneEnCours;
  return valeur === undefined || valeur === null ? undefined : Number(valeur);
}

/**
 * Ligne de SYS_PARAMS_VALEURS de (définition, Utilisateurs, Campagne) : clé unique de la table (schema.sql l. 40).
 * À reprendre : variante « avec IDSociete » de la recherche (paramètre G) — condition (multi-société,
 * SYS_PARAMS_DEFINITIONS.FiltreSupplementaireSiMultiSociete ?) et société en cours non décrites : seule la variante
 * sans IDSociete est jouée.
 */
async function valeurEnregistree(idDefinition: string, utilisateurs: string, campagne: number): Promise<string | undefined> {
  const resultat = await executant().query<{ Valeur: string }>(
    'SELECT "Valeur" FROM "SYS_PARAMS_VALEURS" WHERE "IDSYS_PARAMS_DEFINITIONS" = $1 AND "Utilisateurs" = $2 AND "Campagne" = $3 LIMIT 1',
    [idDefinition, utilisateurs, campagne],
  );
  return resultat.rows[0]?.Valeur;
}

/**
 * Enregistre la valeur sur la ligne (définition, Utilisateurs, Campagne) en une seule instruction : INSERT … ON CONFLICT
 * sur la clé unique de la table (schema.sql l. 40), sûre sous écritures concurrentes (DEC-13). IDSociete reste NULL,
 * comme la variante « sans IDSociete » lue par `valeurEnregistree`. Jouée dans la transaction en cours s'il y en a une.
 */
async function enregistrerValeur(idDefinition: string, utilisateurs: string, campagne: number, valeur: string): Promise<void> {
  await executant().query(
    'INSERT INTO "SYS_PARAMS_VALEURS" ("IDSYS_PARAMS_DEFINITIONS", "Utilisateurs", "Campagne", "Valeur", "IDSociete") ' +
      'VALUES ($1, $2, $3, $4, NULL) ' +
      'ON CONFLICT ("IDSYS_PARAMS_DEFINITIONS", "Utilisateurs", "Campagne") DO UPDATE SET "Valeur" = EXCLUDED."Valeur"',
    [idDefinition, utilisateurs, campagne, valeur],
  );
}

/** Port « numérotation » : numéro suivant d'un compteur de COMPTEURS, sûr sous écritures concurrentes. */
export abstract class NumerotationPort {
  abstract suivant(compteur: string): Promise<string>;
}

/**
 * Journal sur la base : une ligne de JOURNAL_DE_BORD par action, datée par l'horloge du socle.
 * À reprendre : sources absentes (DEC-11, Composant_JournalDeBord) — sens de NumAction (lien avec
 * SYS_CompteurJDB), de NomMachine et de Version ; DateHeureLocale prise égale à l'heure du serveur (déduction).
 */
export class JournalSurBase extends JournalPort {
  constructor(private readonly horloge: ClockPort) {
    super();
  }

  async inscrire(entree: EntreeJournal): Promise<void> {
    const maintenant = this.horloge.now();
    const valeurs = [
      entree.action,
      entree.etape ?? null,
      entree.divers1 ?? null,
      entree.divers2 ?? null,
      entree.cheminAssocie ?? null,
      entree.commentaire ?? null,
      entree.utilisateur ?? null,
      maintenant,
      maintenant,
    ];
    try {
      // Dans une transaction (TransactionPort), l'entrée est validée ou annulée avec elle.
      await executant().query(
        'INSERT INTO "JOURNAL_DE_BORD" ("Libelle_Action", "Etape", "Divers1", "Divers2", "CheminAssocie", "Commentaire", ' +
          '"Utilisateur", "DateHeureLocale", "DateHeureServeur") VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)',
        valeurs,
      );
    } catch (erreur) {
      throw refusDeLaBase(erreur);
    }
  }
}

/** Journal en mémoire : démarrage sans base et tests ; les entrées restent lisibles. */
export class JournalEnMemoire extends JournalPort {
  readonly entrees: Array<EntreeJournal & { le: Date }> = [];

  constructor(private readonly horloge: ClockPort) {
    super();
  }

  async inscrire(entree: EntreeJournal): Promise<void> {
    retenirAvantEcriture(this, () => {
      const nombre = this.entrees.length;
      return () => {
        this.entrees.length = nombre;
      };
    });
    this.entrees.push({ ...entree, le: this.horloge.now() });
  }
}

/** Message de la cible, absent de l'origine : numérotation du socle pas encore branchée sur la base. */
export const MESSAGE_NUMEROTATION_NON_BRANCHEE = 'La numérotation n’est pas encore disponible.';

/** Sans base : aucune définition ni valeur lisible (lecture et enregistrement refusés en 501). */
export class ParametresNonBranches extends ParametresPort {
  async lire(): Promise<string | undefined> {
    throw new BusinessError('not_implemented', MESSAGE_PARAMETRES_NON_BRANCHES);
  }

  /** Sans base, aucune définition : (famille, clé) n'est jamais défini. */
  async estDefini(): Promise<boolean> {
    return false;
  }

  async definition(): Promise<DefinitionParametre | undefined> {
    return undefined;
  }

  /** Sans base, aucune définition : aucun identifiant n'en désigne une. */
  async familleEtClef(): Promise<FamilleEtClefParametre | undefined> {
    return undefined;
  }

  protected async enregistrer(): Promise<void> {
    throw new BusinessError('not_implemented', MESSAGE_ECRITURE_PARAMETRES_NON_BRANCHEE);
  }
}

/**
 * Paramètres sur la base : définitions lues dans SYS_PARAMS_DEFINITIONS, valeur lue par Parametre_Lit, valeur enregistrée
 * dans SYS_PARAMS_VALEURS sur la ligne même que Parametre_Lit relit (déduction : Parametre_Ecrit, code absent, DEC-11).
 */
export class ParametresSurBase extends ParametresPort {
  /**
   * Parametre_Lit(sFamille, sClef) : [COM-R3] [COM-R4], définition (FamilleClef), [COM-R5], campagne selon
   * Niveau_De_Deploiement, ligne de SYS_PARAMS_VALEURS selon Type_De_Parametre ; sans ligne, Valeur_Par_Defaut de la
   * définition (branche « aucune valeur enregistrée », d'après web/src/pages/socle/model/parametres-provisoire.ts).
   * À reprendre : poste (« P »), niveau de déploiement autre que 1 ou 2 et absence de société en cours : non décrits,
   * refus 501 plutôt qu'une valeur devinée ; création éventuelle de la ligne manquante par l'origine : non décrite.
   */
  async lire(famille: string, clef: string, login?: string): Promise<string | undefined> {
    verifierFamilleEtClefLues(famille, clef);
    try {
      const definition = await definitionLue(famille, clef);
      verifierParametreLuDefini(famille, clef, definition !== undefined);
      const { id, typeDeParametre, niveauDeDeploiement, valeurParDefaut } = definition as DefinitionLue;
      const critere = utilisateursCherches(typeDeParametre, login);
      if ('nonTraduit' in critere) throw new BusinessError('not_implemented', MESSAGE_PARAMETRES_NON_BRANCHES);
      if ('sansLigne' in critere) return valeurParDefaut;
      const campagne = await campagneCherchee(niveauDeDeploiement, campagneEnCoursSurBase);
      if (campagne === undefined) throw new BusinessError('not_implemented', MESSAGE_PARAMETRES_NON_BRANCHES);
      return (await valeurEnregistree(id, critere.utilisateurs, campagne)) ?? valeurParDefaut;
    } catch (erreur) {
      throw refusDeLaBase(erreur);
    }
  }

  async estDefini(famille: string, clef: string): Promise<boolean> {
    return definiSurBase(famille, clef);
  }

  async definition(famille: string, clef: string): Promise<DefinitionParametre | undefined> {
    return definitionSurBase(famille, clef);
  }

  async familleEtClef(idDefinition: number): Promise<FamilleEtClefParametre | undefined> {
    return familleEtClefSurBase(idDefinition);
  }

  /**
   * Enregistrement après les contrôles d'écriture ([COM-R127] à [COM-R138], appliqués par `ecrire`) : ligne choisie
   * comme à la lecture (Utilisateurs selon Type_De_Parametre, Campagne selon Niveau_De_Deploiement). Hypothèse
   * (Parametre_Ecrit absent, DEC-11) : l'écriture vise la ligne que la lecture relit, pour qu'une valeur écrite soit lue.
   * À reprendre : poste (« P »), paramètre utilisateur sans session, niveau de déploiement autre que 1 ou 2, campagne en
   * cours introuvable, définition disparue entre contrôle et enregistrement : ligne non décrite, refus 501, rien d'écrit.
   */
  protected async enregistrer(ecriture: EcritureParametre): Promise<void> {
    try {
      const definition = await definitionLue(ecriture.famille, ecriture.clef);
      if (definition === undefined) throw new BusinessError('not_implemented', MESSAGE_ECRITURE_PARAMETRES_NON_BRANCHEE);
      const critere = utilisateursCherches(definition.typeDeParametre, ecriture.login);
      if (!('utilisateurs' in critere)) throw new BusinessError('not_implemented', MESSAGE_ECRITURE_PARAMETRES_NON_BRANCHEE);
      const campagne = await campagneCherchee(definition.niveauDeDeploiement, campagneEnCoursSurBase);
      if (campagne === undefined) throw new BusinessError('not_implemented', MESSAGE_ECRITURE_PARAMETRES_NON_BRANCHEE);
      await enregistrerValeur(definition.id, critere.utilisateurs, campagne, ecriture.valeur);
    } catch (erreur) {
      throw refusDeLaBase(erreur);
    }
  }
}

/** Rubriques de COMPTEURS (database/schema.sql) : seuls noms de compteur admis dans la requête. */
export const COMPTEURS_CONNUS: readonly string[] = [
  'COMPTEUR_OPERATION',
  'COMPTEUR_PARTS',
  'COMPTEUR_REPARTITIONS_APPORTS',
  'COMPTEUR_PREFACTURES_COLLECTES',
  'COMPTEUR_PREFACTURES_APPORTS',
  'COMPTEUR_PREFACTURES_MANUELS',
  'COMPTEUR_FACTURES',
  'COMPTEUR_CPT',
  'COMPTEUR_DAE',
  'COMPTEUR_DSAE',
  'COMPTEUR_PREFACTURES_GROUPEMENTS',
];

/** Message de la cible (absent de l'origine) : COMPTEURS ne contient aucune ligne. */
export const MESSAGE_COMPTEURS_ABSENTS = 'Aucune ligne de compteurs n’est enregistrée : numérotation impossible.';

/**
 * Numérotation sur la base, d'après Genere_Num_Operation (docs/origine/procedures-3.md l. 1674-1684, cité par la
 * consigne) : lecture bloquante de la première ligne de COMPTEURS, compteur + 1, enregistrement, numéro rendu après
 * incrément. Jouée dans la transaction du cœur (jointe à une transaction en cours, sinon la sienne) : le verrou
 * (SELECT … FOR UPDATE) est tenu jusqu'à la validation, deux numérotations concurrentes ne rendent pas le même numéro.
 * La mise en forme du numéro (« 09d ») reste à l'appelant. Déduction : la « première » ligne est celle de plus petit
 * IDCOMPTEURS. À reprendre : comportement de l'origine sans ligne dans COMPTEURS (refus 404 de la cible).
 */
export class NumerotationSurBase extends NumerotationPort {
  constructor(private readonly transaction: TransactionPort) {
    super();
  }

  async suivant(compteur: string): Promise<string> {
    if (!COMPTEURS_CONNUS.includes(compteur)) throw new Error(`Compteur inconnu de COMPTEURS : ${compteur}`);
    return this.transaction.executer(async () => {
      const lue = await executant().query<{ IDCOMPTEURS: number | string }>(
        'SELECT "IDCOMPTEURS" FROM "COMPTEURS" ORDER BY "IDCOMPTEURS" LIMIT 1 FOR UPDATE',
      );
      const ligne = lue.rows[0];
      if (!ligne) throw new BusinessError('not_found', MESSAGE_COMPTEURS_ABSENTS);
      const ecrite = await executant().query<{ numero: string }>(
        `UPDATE "COMPTEURS" SET "${compteur}" = COALESCE("${compteur}", 0) + 1 WHERE "IDCOMPTEURS" = $1 RETURNING "${compteur}"::text AS numero`,
        [ligne.IDCOMPTEURS],
      );
      return String(ecrite.rows[0]?.numero);
    });
  }
}

/** Sans base : numérotation non branchée (refus 501). */
export class NumerotationNonBranchee extends NumerotationPort {
  async suivant(): Promise<string> {
    throw new BusinessError('not_implemented', MESSAGE_NUMEROTATION_NON_BRANCHEE);
  }
}

/**
 * Définitions déclarées d'office dans la doublure (sans valeur) : couples lus par des tests de modules déjà livrés qui
 * ne les déclarent pas, lus comme sans valeur depuis que la doublure applique [COM-R5] comme la base.
 * - « Dossier[Préférences] » EmailingSMTPExpediteur : courriers-et-liens, envoi-emailing.service.spec.ts ([COM-R3] [COM-R4]).
 * - « FAMILLE_ESSAI » AUTRE : couple FICTIF de connexion, parametre-de-session.service.spec.ts (valeur absente → null).
 */
export const DEFINITIONS_DE_LA_DOUBLURE: ReadonlyArray<readonly [famille: string, clef: string]> = [
  ['Dossier[Préférences]', 'EmailingSMTPExpediteur'],
  ['FAMILLE_ESSAI', 'AUTRE'],
];

/**
 * Paramètres en mémoire (famille, clé → valeur ; définitions sans valeur en second) : doublure des tests.
 * La valeur ne dépend pas de l'utilisateur (règle de choix À reprendre, DEC-11) ; chaque lecture est
 * retenue dans `lectures`, pour vérifier l'identifiant de session transmis. `lire` applique les contrôles de
 * Parametre_Lit comme ParametresSurBase ([COM-R3] [COM-R4] [COM-R5]) ; sont définis les couples fournis et
 * DEFINITIONS_DE_LA_DOUBLURE.
 */
export class ParametresEnMemoire extends ParametresPort {
  readonly lectures: Array<{ famille: string; clef: string; login: string | undefined }> = [];
  /** Écritures enregistrées (après contrôles), dans l'ordre. */
  readonly ecritures: EcritureParametre[] = [];
  private readonly valeurs = new Map<string, string>();
  private readonly definitions = new Map<string, DefinitionParametre | undefined>();
  private readonly identifiants = new Map<number, FamilleEtClefParametre>();

  /**
   * `identifiants` : IDSYS_PARAMS_DEFINITIONS de définitions (famille, clé), lus par `familleEtClef` ; une définition
   * ainsi identifiée est définie (neutre si elle n'est pas détaillée), pour que les contrôles d'écriture s'appliquent sans base.
   */
  constructor(
    valeurs: ReadonlyArray<[famille: string, clef: string, valeur: string]> = [],
    definitionsSansValeur: ReadonlyArray<[famille: string, clef: string]> = [],
    definitionsDetaillees: ReadonlyArray<[famille: string, clef: string, definition: DefinitionParametre]> = [],
    identifiants: ReadonlyArray<[idDefinition: number, famille: string, clef: string]> = [],
  ) {
    super();
    for (const [famille, clef] of DEFINITIONS_DE_LA_DOUBLURE) this.definitions.set(cleDeParametre(famille, clef), undefined);
    for (const [famille, clef, valeur] of valeurs) {
      this.valeurs.set(cleDeParametre(famille, clef), valeur);
      this.definitions.set(cleDeParametre(famille, clef), undefined);
    }
    for (const [famille, clef] of definitionsSansValeur) this.definitions.set(cleDeParametre(famille, clef), undefined);
    for (const [famille, clef, definition] of definitionsDetaillees) this.definitions.set(cleDeParametre(famille, clef), definition);
    for (const [id, famille, clef] of identifiants) {
      this.identifiants.set(id, { famille, clef });
      const cle = cleDeParametre(famille, clef);
      if (!this.definitions.has(cle)) this.definitions.set(cle, undefined);
    }
  }

  async familleEtClef(idDefinition: number): Promise<FamilleEtClefParametre | undefined> {
    const trouvee = this.identifiants.get(idDefinition);
    return trouvee ? { ...trouvee } : undefined;
  }

  /**
   * Parametre_Lit en mémoire : [COM-R3] [COM-R4] longueurs, puis [COM-R5] couple défini (même résultat que `estDefini`,
   * [COM-R7]), avec les messages d'origine de ParametresSurBase ; lecture non silencieuse comme sur la base
   * (bSilencieuxSiParamNonDefini non exposé). Valeur enregistrée, sinon undefined.
   */
  async lire(famille: string, clef: string, login?: string): Promise<string | undefined> {
    this.lectures.push({ famille, clef, login });
    verifierFamilleEtClefLues(famille, clef);
    verifierParametreLuDefini(famille, clef, await this.estDefini(famille, clef));
    return this.valeurs.get(cleDeParametre(famille, clef));
  }

  async estDefini(famille: string, clef: string): Promise<boolean> {
    return this.definitions.has(cleDeParametre(famille, clef));
  }

  /** Définition détaillée si elle a été fournie ; sinon, définition neutre (titre = clé, aucun type ni borne). */
  async definition(famille: string, clef: string): Promise<DefinitionParametre | undefined> {
    const cle = cleDeParametre(famille, clef);
    if (!this.definitions.has(cle)) return undefined;
    return this.definitions.get(cle) ?? { titre: clef, typeDeValeur: '', nombreDecimale: 0, borneMin: '', borneMax: '' };
  }

  protected async enregistrer(ecriture: EcritureParametre): Promise<void> {
    retenirAvantEcriture(this, () => {
      const nombre = this.ecritures.length;
      const valeursAvant = new Map(this.valeurs);
      return () => {
        this.ecritures.length = nombre;
        this.valeurs.clear();
        for (const [cle, valeur] of valeursAvant) this.valeurs.set(cle, valeur);
      };
    });
    this.valeurs.set(cleDeParametre(ecriture.famille, ecriture.clef), ecriture.valeur);
    this.ecritures.push(ecriture);
  }
}

/** Numérotation en mémoire (1, 2, 3… par compteur) : doublure des tests. */
export class NumerotationEnMemoire extends NumerotationPort {
  private readonly derniers = new Map<string, bigint>();

  async suivant(compteur: string): Promise<string> {
    const numero = (this.derniers.get(compteur) ?? 0n) + 1n;
    this.derniers.set(compteur, numero);
    return numero.toString();
  }
}
