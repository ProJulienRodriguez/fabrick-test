import type { QueryResult, QueryResultRow } from 'pg';
import { database } from './database';
import { refusDeLaBase } from './refus-base';
import { clientDeTransaction, dansLeContexte, enTransaction, TransactionPort } from './unite-de-travail';

/** Ce qui exécute une requête : la connexion de la transaction en cours, sinon les connexions partagées. */
export interface Executant {
  query<R extends QueryResultRow = QueryResultRow>(sql: string, params?: unknown[]): Promise<QueryResult<R>>;
}

/** Exécutant d'une requête du cœur : dans une transaction, sa connexion ; hors transaction, le pool. */
export function executant(): Executant {
  return clientDeTransaction() ?? database();
}

/**
 * Transaction PostgreSQL : BEGIN sur une connexion réservée, `travail` (toutes les requêtes du
 * cœur passent par cette connexion), puis COMMIT ; toute erreur → ROLLBACK, erreur relancée (un
 * refus de la base, y compris au COMMIT, devient une erreur de saisie : refus-base.ts).
 */
export class TransactionSurBase extends TransactionPort {
  async executer<R>(travail: () => Promise<R>): Promise<R> {
    // Transaction imbriquée : jointe à la transaction englobante (une seule validation, à la fin).
    if (enTransaction()) return travail();
    const client = await database().connect();
    let connexionRompue: Error | undefined;
    try {
      await client.query('BEGIN');
      const resultat = await dansLeContexte(client, [], travail);
      await client.query('COMMIT');
      return resultat;
    } catch (erreur) {
      try {
        await client.query('ROLLBACK');
      } catch (echec) {
        // Annulation impossible : la connexion est écartée du pool plutôt que réutilisée.
        connexionRompue = echec instanceof Error ? echec : new Error(String(echec));
      }
      throw refusDeLaBase(erreur);
    } finally {
      client.release(connexionRompue);
    }
  }
}
