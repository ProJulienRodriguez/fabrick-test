import { Pool, types } from 'pg';
import { env } from '../config/env';

/** Base cible configurée : DATABASE_URL (postgres://utilisateur:motdepasse@hôte:5432/base). */
export function hasDatabase(): boolean {
  return Boolean(env.databaseUrl);
}

// Dates et horodatages tels que stockés (AAAA-MM-JJ…) : pas de décalage de fuseau en JSON.
types.setTypeParser(types.builtins.DATE, (value) => value);
types.setTypeParser(types.builtins.TIMESTAMP, (value) => value);
// BIGINT (identifiants automatiques) : nombre tant qu'il est exact. Les NUMERIC (montants)
// restent des chaînes, valeur exacte : à convertir avec une bibliothèque décimale si besoin.
types.setTypeParser(types.builtins.INT8, (value) => {
  const number = Number(value);
  return Number.isSafeInteger(number) ? number : value;
});

let pool: Pool | undefined;

/** Connexions partagées à la base, ouvertes à la première requête. */
export function database(): Pool {
  if (!pool) {
    pool = new Pool({ connectionString: env.databaseUrl });
    // Connexion inactive coupée par la base : signalée, la suivante est rouverte.
    pool.on('error', (error) => console.error('Base PostgreSQL :', error.message));
  }
  return pool;
}
