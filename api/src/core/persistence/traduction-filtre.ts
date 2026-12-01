import { identifiant, type ConditionDeFiltre, type TraductionDeFiltre } from './test-filtre';
import { executant } from './transaction-pg';

/*
 * Traduction de la chaîne de filtre d'un affichage (SYS_Parametres_Affichages.Filtre, composée par
 * composerFiltre : « condition[Champ][critère]valeur » séparés par « | ») en condition SQL à tester par
 * TestFiltrePort ([COM-R325]).
 *
 * Hypothèse (registre, test de validité des filtres, DECISIONS.md l. 1370 et consigne du référent EQ-BACK) :
 * Genere_Filtre_SQL_Depuis_ChaineParametre absent (procedures-9.md, de la l. 924 à la fin de la procédure).
 * La requête teste seulement si la base accepte le filtre, sans lire de ligne ; le vrai filtre de liste reste
 * au gabarit (DEC-28). En conséquence :
 *  - découpage sur « | », chaque morceau suit ^(\d+)\[([^\]]+)\]\[(\d+)\](.*)$ (valeur : tout ce qui suit le
 *    troisième « ] ») ; un morceau mal formé rend undefined (filtre refusé) ;
 *  - champ comparé aux colonnes de la table (information_schema.columns) ; critère 2 à 11 pour une colonne
 *    de type chaîne, 2 à 7 sinon, tout autre critère refusé ;
 *  - chaque critère admis se teste par "COLONNE" = $n (opérateur neutre : aucun LIKE ni autre sens inventé) ;
 *  - morceaux combinés par AND (le sens des conditions 1, 2, 3 n'est pas repris) ;
 *  - aucune conversion de date : la valeur passe telle quelle en paramètre, un refus de la base rend le filtre invalide.
 * À revoir par le lead back et un expert WinDev à réception de procedures-9.md, et par le comité de pilotage sur DEC-28.
 */

/** Nature d'une colonne pour la plage de critères : « chaine » (texte) ou « autre ». */
export type NatureDeColonne = 'chaine' | 'autre';

/** Colonnes d'une table, par nom exact. */
export type ColonnesDeTable = ReadonlyMap<string, NatureDeColonne>;

const CRITERE_MIN = 2;
const CRITERE_MAX_CHAINE = 11;
const CRITERE_MAX_AUTRE = 7;
const MORCEAU = /^(\d+)\[([^\]]+)\]\[(\d+)\](.*)$/;

interface Morceau {
  readonly champ: string;
  readonly critere: number;
  readonly valeur: string;
}

function lireMorceau(texte: string): Morceau | undefined {
  const lu = MORCEAU.exec(texte);
  if (!lu) return undefined;
  return { champ: lu[2], critere: Number(lu[3]), valeur: lu[4] };
}

/** Morceaux de la chaîne de filtre ; undefined si la chaîne est vide ou si un morceau est mal formé. */
export function decouperFiltre(filtre: string): Morceau[] | undefined {
  if (filtre === '') return undefined;
  const morceaux = filtre.split('|').map(lireMorceau);
  return morceaux.every((morceau) => morceau !== undefined) ? morceaux : undefined;
}

/** Critère admis : 2 à 11 (chaîne), 2 à 7 (autre) ; nature inconnue (liste des colonnes indisponible) : 2 à 11. */
function critereAdmis(critere: number, nature: NatureDeColonne | undefined): boolean {
  const maximum = nature === 'autre' ? CRITERE_MAX_AUTRE : CRITERE_MAX_CHAINE;
  return critere >= CRITERE_MIN && critere <= maximum;
}

/** Nature de la colonne ; `null` : champ inconnu de la table. `colonnes` absent : liste indisponible (sans base). */
function natureDuChamp(champ: string, colonnes: ColonnesDeTable | undefined): NatureDeColonne | undefined | null {
  if (colonnes === undefined) return undefined;
  return colonnes.get(champ) ?? null;
}

/**
 * Condition SQL du filtre, valeurs en paramètres ($1…$n) ; undefined (filtre refusé) si la chaîne est vide ou mal
 * formée, si un champ est inconnu de `colonnes` ou si un critère est hors plage. Sans `colonnes`, le champ n'est pas vérifié.
 */
export function traduireFiltreAffichage(filtre: string, colonnes?: ColonnesDeTable): ConditionDeFiltre | undefined {
  const morceaux = decouperFiltre(filtre);
  if (!morceaux) return undefined;
  const termes: string[] = [];
  for (const morceau of morceaux) {
    const nature = natureDuChamp(morceau.champ, colonnes);
    if (nature === null || !critereAdmis(morceau.critere, nature)) return undefined;
    termes.push(`${identifiant(morceau.champ)} = $${termes.length + 1}`);
  }
  return { sql: termes.join(' AND '), valeurs: morceaux.map((morceau) => morceau.valeur) };
}

/** TraductionDeFiltre des affichages pour les colonnes données (absentes : champ non vérifié). */
export function traductionFiltreAffichage(colonnes?: ColonnesDeTable): TraductionDeFiltre {
  return (filtre) => traduireFiltreAffichage(filtre, colonnes);
}

/** Port « colonnes d'une table » ; undefined : liste indisponible (démarrage sans base). Table inconnue : liste vide. */
export abstract class ColonnesDeTablePort {
  abstract colonnes(table: string): Promise<ColonnesDeTable | undefined>;
}

/** Types PostgreSQL de texte (information_schema.columns.data_type) : colonnes « chaîne ». */
const TYPES_CHAINE = new Set(['character varying', 'character', 'text']);

/** Colonnes lues dans information_schema.columns du schéma courant (noms de tables conservés, database/schema.sql). */
export class ColonnesSurBase extends ColonnesDeTablePort {
  async colonnes(table: string): Promise<ColonnesDeTable> {
    const resultat = await executant().query<{ column_name: string; data_type: string }>(
      'SELECT column_name, data_type FROM information_schema.columns WHERE table_schema = current_schema() AND table_name = $1',
      [table],
    );
    return new Map(
      resultat.rows.map((ligne): [string, NatureDeColonne] => [ligne.column_name, TYPES_CHAINE.has(ligne.data_type) ? 'chaine' : 'autre']),
    );
  }
}

/** Sans base : aucune liste de colonnes disponible (le champ n'est pas vérifié, rien n'est simulé). */
export class ColonnesSansBase extends ColonnesDeTablePort {
  async colonnes(): Promise<undefined> {
    return undefined;
  }
}

/** Doublure des tests : colonnes fixées par table ; table absente → liste vide. */
export class ColonnesEnMemoire extends ColonnesDeTablePort {
  constructor(private readonly tables: Readonly<Record<string, Readonly<Record<string, NatureDeColonne>>>>) {
    super();
  }

  async colonnes(table: string): Promise<ColonnesDeTable> {
    return new Map(Object.entries(this.tables[table] ?? {}));
  }
}
