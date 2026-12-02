import { z } from 'zod';

const confirmation = z.union([z.boolean(), z.literal(1), z.literal(0), z.string()]).optional();
const uuid = z.string().trim().min(1).max(200);
const dateJour = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'date attendue au format AAAA-MM-JJ');

/** Paramètres de GET /api/factures-d-achat : bannettes séparées par des virgules, SEL_Date, Date_Du, Date_Au, SIREN. */
export const ListeFacturesSchema = z.object({
  bannettes: z.string().max(10000).optional(),
  typeDate: z.coerce.number().int().min(0).max(9).optional(),
  du: dateJour,
  au: dateJour,
  siren: z.string().max(50).optional(),
});

/** Paramètres de GET /api/factures-d-achat/:uuid/cycle-de-vie. */
export const CycleDeVieSchema = z.object({ vue: z.enum(['facture', 'bannette']).optional() });

/** Corps de POST /api/factures-d-achat/importer : factures sélectionnées. */
export const ImporterSchema = z.object({ uuids: z.array(uuid).max(10000) });

const selection = z.array(z.object({ uuid, numero: z.string().max(200), uuidBannette: z.string().max(200).optional() })).max(10000);

/** Corps de POST /api/factures-d-achat/deplacer. */
export const DeplacerSchema = z.object({ factures: selection, uuidBannette: uuid });

/** Corps de POST /api/factures-d-achat/appliquer-statut. */
export const AppliquerStatutSchema = z.object({ factures: selection, statut: z.string().trim().min(1).max(100) });

/** Corps de POST /api/df_compte/creer et /api/df_compte/:id/modifier (colonnes de DF_COMPTE, secret à part). */
export const CompteSchema = z.object({
  Nom: z.string().max(200).optional(),
  Identifiant: z.string().max(500).optional(),
  Secret: z.string().max(500).optional(),
  IP_publique: z.string().max(100).optional(),
  version: z.string().max(200).optional(),
});

/** Corps de POST /api/df_compte/:id/supprimer. */
export const SupprimerSchema = z.object({ confirme: confirmation });

/** Corps de POST /api/df_compte/valider-compte. */
export const ValiditeCompteSchema = z.object({
  Identifiant: z.string().max(500),
  Secret: z.string().max(500).optional(),
  id: z.union([z.string().min(1), z.number().int()]).optional(),
});

/** Corps de POST /api/df_bannette/:id/modifier-type. */
export const TypeBannetteSchema = z.object({ Type: z.coerce.number().int() });
