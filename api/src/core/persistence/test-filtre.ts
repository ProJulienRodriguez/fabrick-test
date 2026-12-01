import { sqlState } from './refus-base';
import { executant, type Executant } from './transaction-pg';
import { enTransaction } from './unite-de-travail';

/*
 * Test d'un filtre sur la base cible, équivalent générique de HFiltre(<fichier>, <filtre SQL>) : la base
 * accepte-t-elle cette condition sur cette table ? Il ne connaît aucun format de filtre : l'appelant lui
 * remet la condition déjà traduite (par exemple depuis la chaîne enregistrée d'un affichage, DEC-28).
 */

/** Condition SQL traduite pour la base cible : les valeurs saisies n'y figurent qu'en paramètres ($1…$n). */
export interface ConditionDeFiltre {
  readonly sql: string;
  readonly valeurs: readonly unknown[];
}

/** Traduction d'une chaîne de filtre en condition SQL ; `undefined` : traduction impossible (filtre SQL vide). */
export type TraductionDeFiltre = (filtre: string) => ConditionDeFiltre | undefined;

/**
 * Port « test d'un filtre » : vrai si la base accepte `condition` sur `table`. Une condition absente ou vide,
 * une table inconnue ou un refus de la base rendent le filtre refusé (à l'origine : filtre SQL vide, clé de
 * parcours vide ou exception, Enregistre_Affichage_Filtres).
 */
export abstract class TestFiltrePort {
  abstract accepte(table: string, condition: ConditionDeFiltre | undefined): Promise<boolean>;
}

function estVide(condition: ConditionDeFiltre | undefined): condition is undefined {
  return condition === undefined || condition.sql.trim() === '';
}

const POINT_DE_REPRISE = 'test_filtre';

/** Identifiant SQL entre guillemets (guillemet intérieur doublé). */
export function identifiant(nom: string): string {
  return `"${nom.replaceAll('"', '""')}"`;
}

async function tableExiste(base: Executant, table: string): Promise<boolean> {
  const resultat = await base.query(
    'SELECT 1 FROM information_schema.tables WHERE table_schema = current_schema() AND table_name = $1 LIMIT 1',
    [table],
  );
  return (resultat.rowCount ?? 0) > 0;
}

/**
 * Requête de test sans lecture de ligne (LIMIT 0) : la base analyse la condition (colonnes, types, syntaxe).
 * Un refus de la base (erreur portant un code SQLSTATE) → faux ; toute autre erreur (connexion) est relancée.
 * Dans une transaction, un point de reprise évite que le refus n'annule la transaction en cours.
 */
async function baseAccepte(base: Executant, table: string, condition: ConditionDeFiltre): Promise<boolean> {
  const transaction = enTransaction();
  if (transaction) await base.query(`SAVEPOINT ${POINT_DE_REPRISE}`);
  try {
    await base.query(`SELECT 1 FROM ${identifiant(table)} WHERE (${condition.sql}) LIMIT 0`, [...condition.valeurs]);
  } catch (erreur) {
    if (sqlState(erreur) === undefined) throw erreur;
    if (transaction) await base.query(`ROLLBACK TO SAVEPOINT ${POINT_DE_REPRISE}`);
    return false;
  }
  if (transaction) await base.query(`RELEASE SAVEPOINT ${POINT_DE_REPRISE}`);
  return true;
}

/** Test sur PostgreSQL : table cherchée dans le schéma courant (noms de tables conservés, database/schema.sql), puis requête de test. */
export class TestFiltreSurBase extends TestFiltrePort {
  async accepte(table: string, condition: ConditionDeFiltre | undefined): Promise<boolean> {
    if (estVide(condition)) return false;
    const base = executant();
    if (!(await tableExiste(base, table))) return false;
    return baseAccepte(base, table, condition);
  }
}

/**
 * Sans base (démarrage en mémoire) : aucune requête de test possible ; seule une condition vide est refusée.
 * À reprendre : choix de la cible (pas de moteur à interroger), à remplacer dès qu'une base est branchée.
 */
export class TestFiltreSansBase extends TestFiltrePort {
  async accepte(_table: string, condition: ConditionDeFiltre | undefined): Promise<boolean> {
    return !estVide(condition);
  }
}

/** Doublure des tests : réponse fixée (`reponse`), condition vide toujours refusée, appels relevés. */
export class TestFiltreEnMemoire extends TestFiltrePort {
  readonly appels: Array<{ table: string; condition: ConditionDeFiltre | undefined }> = [];

  constructor(public reponse = true) {
    super();
  }

  async accepte(table: string, condition: ConditionDeFiltre | undefined): Promise<boolean> {
    this.appels.push({ table, condition });
    return !estVide(condition) && this.reponse;
  }
}
