import type { PoolClient } from 'pg';
import { database } from './database';

/*
 * Verrou nommé commun, équivalent générique de HBloqueFichier(<fichier>, hBlocageEcriture) / HDébloqueFichier :
 * un seul traitement à la fois par nom, pour toutes les instances de l'API qui partagent la base. Il ne connaît
 * aucun nom ni aucun message : l'appelant choisit le nom (par exemple celui du fichier d'origine) et le refus.
 */

/** Port « verrou nommé » : `prendre` renvoie faux, sans attendre, si un autre traitement tient déjà ce nom. */
export abstract class VerrouPort {
  abstract prendre(nom: string): Promise<boolean>;
  /** Libère le verrou tenu sous ce nom ; sans effet s'il n'est pas tenu par ce processus. */
  abstract liberer(nom: string): Promise<void>;
}

/**
 * Nom commun du verrou d'un enregistrement, `<TABLE>:<id>` (format déjà pris par le module apports). À ne prendre que
 * pour la durée d'un traitement dans une requête : le blocage tenu pendant la saisie est remplacé par le contrôle de
 * version (DEC-26, core/concurrence.ts).
 */
export function nomVerrouEnregistrement(table: string, id: string | number): string {
  return `${table}:${String(id)}`;
}

/** Espace des verrous de l'API dans les verrous consultatifs PostgreSQL (première clé de pg_try_advisory_lock). */
export const ESPACE_DES_VERROUS = 2142;

/**
 * Verrou consultatif PostgreSQL de session (pg_try_advisory_lock(espace, hashtext(nom))) : la connexion qui l'a pris
 * est réservée jusqu'à `liberer`. Une connexion coupée rend le verrou à la base (pas de verrou orphelin). Aucune table
 * (database/schema.sql inchangé). Un nom déjà tenu par ce processus est refusé sans réserver de connexion.
 */
export class VerrouSurBase extends VerrouPort {
  private readonly tenus = new Map<string, PoolClient>();

  async prendre(nom: string): Promise<boolean> {
    if (this.tenus.has(nom)) return false;
    const client = await database().connect();
    try {
      const resultat = await client.query<{ pris: boolean }>('SELECT pg_try_advisory_lock($1, hashtext($2)) AS pris', [
        ESPACE_DES_VERROUS,
        nom,
      ]);
      if (resultat.rows[0]?.pris !== true) {
        client.release();
        return false;
      }
    } catch (erreur) {
      client.release(erreur instanceof Error ? erreur : new Error(String(erreur)));
      throw erreur;
    }
    this.tenus.set(nom, client);
    return true;
  }

  async liberer(nom: string): Promise<void> {
    const client = this.tenus.get(nom);
    if (!client) return;
    this.tenus.delete(nom);
    let connexionRompue: Error | undefined;
    try {
      await client.query('SELECT pg_advisory_unlock($1, hashtext($2))', [ESPACE_DES_VERROUS, nom]);
    } catch (echec) {
      // Déverrouillage impossible : la connexion est écartée du pool, ce qui ferme la session et rend le verrou.
      connexionRompue = echec instanceof Error ? echec : new Error(String(echec));
    } finally {
      client.release(connexionRompue);
    }
  }
}

/** Sans base, et doublure des tests : verrous tenus dans le processus (suffit pour une seule instance de l'API). */
export class VerrouEnMemoire extends VerrouPort {
  private readonly tenus = new Set<string>();

  async prendre(nom: string): Promise<boolean> {
    if (this.tenus.has(nom)) return false;
    this.tenus.add(nom);
    return true;
  }

  async liberer(nom: string): Promise<void> {
    this.tenus.delete(nom);
  }

  /** Vrai si ce nom est tenu (vérifications des tests). */
  estTenu(nom: string): boolean {
    return this.tenus.has(nom);
  }
}
