import type { QueryResult, QueryResultRow } from 'pg';
import { liaisonVersBase } from '../conversions';
import { BusinessError } from '../errors/business-error';
import { critereInconnu, valeurDuFiltre, type Lecture, type Page } from './lecture';
import { refusDeLaBase, sqlState, type OperationBase } from './refus-base';
import { Repository, type TableMapping } from './repository';
import { executant } from './transaction-pg';

/** Identifiant entre guillemets, exactement comme dans database/schema.sql. */
function quote(name: string): string {
  return `"${name.replace(/"/g, '""')}"`;
}

/** Clé illisible pour la colonne (texte pour un nombre, date impossible) : ne désigne aucune ligne. */
const CLE_ILLISIBLE = ['22P02', '22003', '22007', '22008'];

/**
 * Dépôt sur une table PostgreSQL de database/schema.sql : requêtes paramétrées ($1…), noms de
 * tables et de colonnes d'origine, lignes renvoyées avec les propriétés de l'entité. Un refus de la
 * base devient une erreur de saisie (refus-base.ts), une liaison « aucun » est écrite NULL.
 */
export class PgRepository<T extends object> extends Repository<T> {
  /** [propriété, colonne] des propriétés liées à une colonne. */
  private readonly columns: Array<[string, string]>;
  private readonly table: string;
  /** Colonnes lues, renommées en propriétés (`"Prénom" AS "Prenom"`). */
  private readonly selection: string;
  private readonly liaisons: ReadonlySet<string>;

  constructor(private readonly mapping: TableMapping<T>) {
    super();
    this.columns = Object.entries(mapping.columns).filter(
      (entry): entry is [string, string] => typeof entry[1] === 'string',
    );
    this.table = quote(mapping.table);
    this.selection =
      this.columns.length === 0
        ? '*'
        : this.columns.map(([property, column]) => `${quote(column)} AS ${quote(property)}`).join(', ');
    this.liaisons = new Set(mapping.liaisons ?? []);
  }

  /** Toutes les lignes, dans l'ordre de la clé : sans ORDER BY, une ligne modifiée passe en fin de liste et la
   *  « première » ligne change d'une lecture à l'autre (constaté : société en cours lue en tête de liste). */
  async findAll(): Promise<T[]> {
    const column = this.mapping.key && this.mapping.columns[this.mapping.key.property];
    const ordre = column ? ` ORDER BY ${quote(column)}` : '';
    return (await this.query(`SELECT ${this.selection} FROM ${this.table}${ordre}`)).rows;
  }

  async findOne(id: string): Promise<T | undefined> {
    const result = await this.byKey(`SELECT ${this.selection} FROM ${this.table} WHERE ${this.key()} = $1`, [id]);
    return result?.rows[0];
  }

  async create(row: Partial<T>): Promise<T> {
    // Identifiant automatique : toujours attribué par la base (sa séquence reste juste).
    const values = this.values(row, this.mapping.key?.generated ? this.mapping.key.property : undefined);
    const sql =
      values.length === 0
        ? `INSERT INTO ${this.table} DEFAULT VALUES RETURNING ${this.selection}`
        : `INSERT INTO ${this.table} (${values.map(([column]) => quote(column)).join(', ')}) ` +
          `VALUES (${values.map((_, index) => `$${index + 1}`).join(', ')}) RETURNING ${this.selection}`;
    return (await this.query(sql, values.map(([, value]) => value))).rows[0];
  }

  async update(id: string, row: Partial<T>): Promise<T | undefined> {
    const key = this.key();
    // La clé ne se modifie pas.
    const values = this.values(row, this.mapping.key?.property);
    if (values.length === 0) return this.findOne(id);
    const sets = values.map(([column], index) => `${quote(column)} = $${index + 1}`).join(', ');
    const result = await this.query(
      `UPDATE ${this.table} SET ${sets} WHERE ${key} = $${values.length + 1} RETURNING ${this.selection}`,
      [...values.map(([, value]) => value), id],
    );
    return result.rows[0];
  }

  async remove(id: string): Promise<boolean> {
    const result = await this.byKey(`DELETE FROM ${this.table} WHERE ${this.key()} = $1`, [id], 'suppression');
    return (result?.rowCount ?? 0) > 0;
  }

  /** Page filtrée et triée calculée par la base (COUNT, ORDER BY, LIMIT, OFFSET) : colonnes connues seulement. */
  async findPage(lecture: Lecture): Promise<Page<T>> {
    const params: unknown[] = [];
    const conditions = Object.entries(lecture.filtres).map(([propriete, filtre]) => {
      const valeur = valeurDuFiltre(propriete, filtre, this.liaisons);
      if (valeur === null) return `${this.colonneDe(propriete)} IS NULL`;
      params.push(valeur);
      return `${this.colonneDe(propriete)} = $${params.length}`;
    });
    const where = conditions.length === 0 ? '' : ` WHERE ${conditions.join(' AND ')}`;
    const total = await this.query(`SELECT COUNT(*) AS "total" FROM ${this.table}${where}`, params);
    const sql =
      `SELECT ${this.selection} FROM ${this.table}${where}${this.ordre(lecture)} ` +
      `LIMIT $${params.length + 1} OFFSET $${params.length + 2}`;
    const rows = await this.query(sql, [...params, lecture.taille, (lecture.page - 1) * lecture.taille]);
    const compte = (total.rows[0] as unknown as { total: number | string } | undefined)?.total ?? 0;
    return { elements: rows.rows, total: Number(compte), page: lecture.page, taille: lecture.taille };
  }

  /** Tri demandé, puis la clé pour un ordre stable d'une page à l'autre. */
  private ordre(lecture: Lecture): string {
    const termes: string[] = [];
    if (lecture.tri) termes.push(`${this.colonneDe(lecture.tri.propriete)} ${lecture.tri.sens === 'desc' ? 'DESC' : 'ASC'}`);
    const cle = this.mapping.key && this.mapping.columns[this.mapping.key.property];
    if (cle) termes.push(quote(cle));
    return termes.length === 0 ? '' : ` ORDER BY ${termes.join(', ')}`;
  }

  /** Colonne d'une propriété de l'entité : une autre propriété est refusée (400). */
  private colonneDe(propriete: string): string {
    const trouvee = this.columns.find(([property]) => property === propriete);
    if (!trouvee) throw critereInconnu(propriete);
    return quote(trouvee[1]);
  }

  /** Colonne de la clé primaire : sans clé, la base ne sait pas quelle ligne viser. */
  private key(): string {
    const column = this.mapping.key && this.mapping.columns[this.mapping.key.property];
    if (!column) {
      throw new BusinessError(
        'not_implemented',
        `Table ${this.mapping.table} sans clé primaire dans database/schema.sql : lecture et création seulement ; définir une clé pour lire, modifier ou supprimer une ligne.`,
      );
    }
    return quote(column);
  }

  /** [colonne, valeur] des propriétés fournies, hors propriété exclue : seules les colonnes connues sont écrites. */
  private values(row: Partial<T>, skip?: string): Array<[string, unknown]> {
    const given = row as Record<string, unknown>;
    return this.columns
      .filter(([property]) => property !== skip && given[property] !== undefined)
      .map(([property, column]) => [column, this.liaisons.has(property) ? liaisonVersBase(given[property]) : given[property]]);
  }

  private async query(sql: string, params: unknown[] = []): Promise<QueryResult<T & QueryResultRow>> {
    try {
      return await executant().query<T & QueryResultRow>(sql, params);
    } catch (error) {
      throw refusDeLaBase(error, 'ecriture', this.mapping.table);
    }
  }

  /** Ligne désignée par sa clé : une clé illisible pour la colonne ne désigne aucune ligne. */
  private async byKey(
    sql: string,
    params: unknown[],
    operation: OperationBase = 'ecriture',
  ): Promise<QueryResult<T & QueryResultRow> | undefined> {
    try {
      return await executant().query<T & QueryResultRow>(sql, params);
    } catch (error) {
      if (CLE_ILLISIBLE.includes(sqlState(error) ?? '')) return undefined;
      throw refusDeLaBase(error, operation, this.mapping.table);
    }
  }
}
