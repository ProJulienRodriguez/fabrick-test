import { liaisonVersBase } from '../conversions';
import { paginer, type Lecture, type Page } from './lecture';
import { retenirAvantEcriture } from './unite-de-travail';

/** Port de persistance d'une ressource (lignes identifiées par une clé). */
export abstract class Repository<T> {
  abstract findAll(): Promise<T[]>;
  abstract findOne(id: string): Promise<T | undefined>;
  abstract create(row: Partial<T>): Promise<T>;
  abstract update(id: string, row: Partial<T>): Promise<T | undefined>;
  abstract remove(id: string): Promise<boolean>;

  /** Page filtrée et triée (lecture.ts) ; par défaut calculée sur findAll, remplacée par une requête en base. */
  async findPage(lecture: Lecture): Promise<Page<T>> {
    return paginer((await this.findAll()) as unknown as object[], lecture) as unknown as Page<T>;
  }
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
  /** Propriétés de liaison (« lien vide HFSQL (0) → NULL » dans schema.sql) : « aucun » écrit NULL (conversions.ts). */
  liaisons?: ReadonlyArray<keyof T & string>;
}

/** Ligne dont les liaisons « aucun » (0, '') valent null, comme en base. */
export function avecLiaisons<T>(row: Partial<T>, liaisons: ReadonlySet<string>): Partial<T> {
  if (liaisons.size === 0) return row;
  const copie: Record<string, unknown> = { ...row };
  for (const propriete of liaisons) {
    if (propriete in copie) copie[propriete] = liaisonVersBase(copie[propriete]);
  }
  return copie as Partial<T>;
}

/** Dépôt en mémoire : pour démarrer et tester sans base, jamais en production. */
export class InMemoryRepository<T extends object> extends Repository<T> {
  private readonly rows = new Map<string, T>();
  private readonly liaisons: ReadonlySet<string>;
  private next = 1;

  constructor(
    private readonly key: string,
    options: { liaisons?: readonly string[] } = {},
  ) {
    super();
    this.liaisons = new Set(options.liaisons ?? []);
  }

  async findAll(): Promise<T[]> {
    return [...this.rows.values()];
  }

  async findOne(id: string): Promise<T | undefined> {
    return this.rows.get(id);
  }

  /** Dans une transaction en mémoire, l'état avant la première écriture, restauré si elle est annulée. */
  private retenir(): void {
    retenirAvantEcriture(this, () => {
      const lignes = [...this.rows];
      const suivant = this.next;
      return () => {
        this.rows.clear();
        for (const [cle, ligne] of lignes) this.rows.set(cle, ligne);
        this.next = suivant;
      };
    });
  }

  async create(row: Partial<T>): Promise<T> {
    this.retenir();
    const given = (row as Record<string, unknown>)[this.key];
    const id = given === undefined || given === null || given === '' ? this.next++ : given;
    const saved = { ...avecLiaisons(row, this.liaisons), [this.key]: id } as T;
    this.rows.set(String(id), saved);
    return saved;
  }

  async update(id: string, row: Partial<T>): Promise<T | undefined> {
    const current = this.rows.get(id);
    if (!current) return undefined;
    this.retenir();
    const saved = { ...current, ...avecLiaisons(row, this.liaisons), [this.key]: (current as Record<string, unknown>)[this.key] } as T;
    this.rows.set(id, saved);
    return saved;
  }

  async remove(id: string): Promise<boolean> {
    this.retenir();
    return this.rows.delete(id);
  }

  async findPage(lecture: Lecture): Promise<Page<T>> {
    return paginer([...this.rows.values()], lecture, this.liaisons);
  }
}
