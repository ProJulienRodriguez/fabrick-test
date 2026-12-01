import { AsyncLocalStorage } from 'node:async_hooks';
import type { PoolClient } from 'pg';

/*
 * Unité de travail (équivalent de HTransactionDébut / HTransactionFin / HTransactionAnnule) :
 * toutes les écritures faites pendant `executer`, par n'importe quel dépôt du cœur, y compris
 * celles d'un autre module appelé par sa surface public/, sont validées ensemble ou annulées
 * ensemble. Le contexte suit l'appel asynchrone (AsyncLocalStorage) : aucun dépôt ne change de
 * signature.
 */

/** Contexte de la transaction en cours. */
interface Contexte {
  /** Connexion PostgreSQL de la transaction (absente pour la transaction en mémoire). */
  readonly client?: PoolClient;
  /** Restaurations à jouer, dans l'ordre inverse, si la transaction est annulée (mémoire). */
  readonly annulations: Array<() => void>;
  /** Doublures déjà sauvegardées dans cette transaction. */
  readonly retenus: Set<object>;
}

const contexte = new AsyncLocalStorage<Contexte>();

/** Port « unité de travail » : `travail` s'exécute en une seule transaction ; une erreur annule tout et est relancée. */
export abstract class TransactionPort {
  abstract executer<R>(travail: () => Promise<R>): Promise<R>;
}

/** Vrai pendant une transaction ouverte par un TransactionPort. */
export function enTransaction(): boolean {
  return contexte.getStore() !== undefined;
}

/** Connexion PostgreSQL de la transaction en cours, s'il y en a une (transaction-pg.ts). */
export function clientDeTransaction(): PoolClient | undefined {
  return contexte.getStore()?.client;
}

/** Exécute `travail` dans un nouveau contexte de transaction. */
export function dansLeContexte<R>(client: PoolClient | undefined, annulations: Array<() => void>, travail: () => Promise<R>): Promise<R> {
  return contexte.run({ client, annulations, retenus: new Set() }, travail);
}

/**
 * Doublure en mémoire : avant sa première écriture dans une transaction, `proprietaire` fournit un
 * instantané (`sauvegarder` rend la fonction qui le restaure), rejoué si la transaction est annulée.
 * Sans transaction, ne fait rien.
 */
export function retenirAvantEcriture(proprietaire: object, sauvegarder: () => () => void): void {
  const courant = contexte.getStore();
  if (!courant || courant.client || courant.retenus.has(proprietaire)) return;
  courant.retenus.add(proprietaire);
  courant.annulations.push(sauvegarder());
}

/** Transaction en mémoire : démarrage sans base et tests ; une erreur restaure les doublures du cœur (InMemoryRepository, journal). */
export class TransactionEnMemoire extends TransactionPort {
  async executer<R>(travail: () => Promise<R>): Promise<R> {
    // Transaction imbriquée : jointe à la transaction englobante (une seule validation, à la fin).
    if (enTransaction()) return travail();
    const annulations: Array<() => void> = [];
    try {
      return await dansLeContexte(undefined, annulations, travail);
    } catch (erreur) {
      for (let index = annulations.length - 1; index >= 0; index -= 1) annulations[index]();
      throw erreur;
    }
  }
}
