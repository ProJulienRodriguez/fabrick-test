/*
 * Fiches de tiers du lot L7 (Fiche client, Fiche courtier, Fiche fournisseur, Fiche transporteur).
 * Les tables CLIENTS, COURTIERS, FOURNISSEURS et TRANSPORTEURS appartiennent à d'autres modules
 * (référentiel, imports de données) : le lot n'en possède aucune (TACHE.md, « Tables : aucune »).
 * Fiche PAYS n'a aucun contrôle local (docs/origine/fiche_pays.md) : elle n'a pas d'entrée ici.
 */

/** Fiches de tiers dont le lot porte les contrôles (nom de la ressource d'API du propriétaire). */
export const FICHES_TIERS = ['clients', 'courtiers', 'fournisseurs', 'transporteurs'] as const;

export type FicheTiers = (typeof FICHES_TIERS)[number];

/** Valeur saisie dans un champ de fiche : texte, nombre, booléen ou vide. */
export type ValeurSaisie = string | number | boolean | null | undefined;

/** Saisie d'une fiche de tiers : colonnes d'origine de la table (CODE, RAISON_SOCIALE…). */
export type SaisieFiche = Readonly<Record<string, ValeurSaisie>>;

/** Ligne enregistrée d'une table de tiers, telle que la rend son propriétaire. */
export type FicheEnregistree = Record<string, ValeurSaisie>;

/** Clé primaire de chaque table de tiers (database/schema.sql). */
export const CLE_FICHE: Readonly<Record<FicheTiers, string>> = {
  clients: 'IDCLIENTS',
  courtiers: 'IDCOURTIERS',
  fournisseurs: 'IDFOURNISSEURS',
  transporteurs: 'IDTRANSPORTEURS',
};
