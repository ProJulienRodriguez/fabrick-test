/** Port de persistance d'une ressource (lignes identifiées par une clé). */
export abstract class Repository<T> {
  abstract findAll(): Promise<T[]>;
  abstract findOne(id: string): Promise<T | undefined>;
  abstract create(row: Partial<T>): Promise<T>;
  abstract update(id: string, row: Partial<T>): Promise<T | undefined>;
  abstract remove(id: string): Promise<boolean>;
}

/**
 * Nom d'une colonne de database/schema.sql dans la correspondance propriété → colonne : un nom,
 * jamais une valeur (une colonne « Password » n'est pas un mot de passe écrit en dur).
 */
export function colonne(nom: string): string {
  return nom;
}

/** Table de database/schema.sql derrière une ressource, pour les dépôts sur la base. */
export interface TableMapping<T> {
  /** Nom de la table dans schema.sql (nom d'origine). */
  table: string;
  /** Colonne de chaque propriété de l'entité : noms d'origine, ceux de schema.sql. */
  columns: { readonly [P in keyof T & string]?: string };
  /** Clé primaire de schema.sql (`generated` : identifiant attribué par la base) ; absente : la table n'a pas de clé. */
  key?: { property: keyof T & string; generated: boolean };
}

/** Dépôt en mémoire : pour démarrer et tester sans base, jamais en production. */
export class InMemoryRepository<T extends object> extends Repository<T> {
  private readonly rows = new Map<string, T>();
  private next = 1;

  constructor(private readonly key: string) {
    super();
  }

  async findAll(): Promise<T[]> {
    return [...this.rows.values()];
  }

  async findOne(id: string): Promise<T | undefined> {
    return this.rows.get(id);
  }

  async create(row: Partial<T>): Promise<T> {
    const given = (row as Record<string, unknown>)[this.key];
    const id = given === undefined || given === null || given === '' ? this.next++ : given;
    const saved = { ...row, [this.key]: id } as T;
    this.rows.set(String(id), saved);
    return saved;
  }

  async update(id: string, row: Partial<T>): Promise<T | undefined> {
    const current = this.rows.get(id);
    if (!current) return undefined;
    const saved = { ...current, ...row, [this.key]: (current as Record<string, unknown>)[this.key] } as T;
    this.rows.set(id, saved);
    return saved;
  }

  async remove(id: string): Promise<boolean> {
    return this.rows.delete(id);
  }
}
