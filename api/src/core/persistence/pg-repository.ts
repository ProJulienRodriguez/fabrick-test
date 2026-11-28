import type { QueryResult, QueryResultRow } from 'pg';
import { BusinessError } from '../errors/business-error';
import { database } from './database';
import { Repository, type TableMapping } from './repository';

/** Identifiant entre guillemets, exactement comme dans database/schema.sql. */
function quote(name: string): string {
  return `"${name.replace(/"/g, '""')}"`;
}

/** Code d'erreur PostgreSQL (SQLSTATE). */
function sqlState(error: unknown): string | undefined {
  const code = (error as { code?: unknown }).code;
  return typeof code === 'string' ? code : undefined;
}

/**
 * Valeur refusée par la base (classes 22 : donnée invalide, 23 : contrainte — obligatoire,
 * doublon, lien) : erreur de saisie (400), avec le message de la base, à remplacer par des
 * messages métier.
 */
function refused(error: unknown): unknown {
  return /^2[23]/.test(sqlState(error) ?? '') ? new BusinessError('invalid', (error as Error).message) : error;
}

/**
 * Dépôt sur une table PostgreSQL de database/schema.sql : requêtes paramétrées ($1…), noms de
 * tables et de colonnes d'origine, lignes renvoyées avec les propriétés de l'entité.
 */
export class PgRepository<T extends object> extends Repository<T> {
  /** [propriété, colonne] des propriétés liées à une colonne. */
  private readonly columns: Array<[string, string]>;
  private readonly table: string;
  /** Colonnes lues, renommées en propriétés (`"Prénom" AS "Prenom"`). */
  private readonly selection: string;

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
  }

  async findAll(): Promise<T[]> {
    return (await this.query(`SELECT ${this.selection} FROM ${this.table}`)).rows;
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
    const result = await this.byKey(`DELETE FROM ${this.table} WHERE ${this.key()} = $1`, [id]);
    return (result?.rowCount ?? 0) > 0;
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
      .map(([property, column]) => [column, given[property]]);
  }

  private async query(sql: string, params: unknown[] = []): Promise<QueryResult<T & QueryResultRow>> {
    try {
      return await database().query<T & QueryResultRow>(sql, params);
    } catch (error) {
      throw refused(error);
    }
  }

  /** Ligne désignée par sa clé : une clé illisible pour la colonne (texte pour un nombre) ne désigne aucune ligne. */
  private async byKey(sql: string, params: unknown[]): Promise<QueryResult<T & QueryResultRow> | undefined> {
    try {
      return await database().query<T & QueryResultRow>(sql, params);
    } catch (error) {
      if (['22P02', '22003', '22007', '22008'].includes(sqlState(error) ?? '')) return undefined;
      throw refused(error);
    }
  }
}
