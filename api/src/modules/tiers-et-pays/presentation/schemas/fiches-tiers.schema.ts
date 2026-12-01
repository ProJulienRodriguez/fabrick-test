import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Colonnes communes aux tables de tiers (database/schema.sql). */
const COORDONNEES = {
  RAISON_SOCIALE: field.optional(),
  NOM: field.optional(),
  PRENOM: field.optional(),
  ADRESSE1: field.optional(),
  ADRESSE2: field.optional(),
  CODEPOSTAL: field.optional(),
  VILLE: field.optional(),
  TELEPHONE1: field.optional(),
  TELEPHONE2: field.optional(),
  ADRESSEEMAIL: field.optional(),
  ADRESSESITE: field.optional(),
  DATEHEURE_MODIFICATION: field.optional(),
};

/** Corps reçu pour la fiche client (CLIENTS) : colonnes connues seulement. */
export const ClientsFicheSchema = z.object({
  IDCLIENTS: field.optional(),
  CODE: field.optional(),
  ...COORDONNEES,
  TELEPHONEPORTABLE: field.optional(),
  TELECOPIE: field.optional(),
  PAYS: field.optional(),
  NUM_TVA: field.optional(),
  NUM_ACCISE: field.optional(),
});

/** Corps reçu pour la fiche courtier (COURTIERS). */
export const CourtiersFicheSchema = z.object({
  IDCOURTIERS: field.optional(),
  CODE: field.optional(),
  ...COORDONNEES,
  TELEPHONEPORTABLE: field.optional(),
  TELECOPIE: field.optional(),
});

/** Corps reçu pour la fiche fournisseur (FOURNISSEURS ; noms de colonnes d'origine, TELEPHONEPORTABLEE compris). */
export const FournisseursFicheSchema = z.object({
  IDFOURNISSEURS: field.optional(),
  CODE_FOURNISSEUR: field.optional(),
  ...COORDONNEES,
  TELEPHONEPORTABLEE: field.optional(),
  TELECOPIEE: field.optional(),
});

/** Corps reçu pour la fiche transporteur (TRANSPORTEURS). */
export const TransporteursFicheSchema = z.object({
  IDTRANSPORTEURS: field.optional(),
  CODE: field.optional(),
  ...COORDONNEES,
  TELEPHONEPORTABLE: field.optional(),
  TELECOPIE: field.optional(),
  FACTRS: field.optional(),
  OBSERVATION: field.optional(),
  PAYS: field.optional(),
  NUM_TVA: field.optional(),
});
