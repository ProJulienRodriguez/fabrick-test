/*
 * Configuration : le SEUL fichier qui lit process.env (règle « configuration-confinee » du
 * harnais). Le reste du code reçoit des valeurs typées.
 */
export const env = {
  /** Port d'écoute de l'API (3000 par défaut). */
  port: Number(process.env.PORT ?? 3000),
  /** Adresse d'écoute : 127.0.0.1 sur le poste, 0.0.0.0 dans un conteneur. */
  host: process.env.HOST ?? '127.0.0.1',
  /** Base cible ; absente : les dépôts gardent les données en mémoire. */
  databaseUrl: process.env.DATABASE_URL || undefined,
};
