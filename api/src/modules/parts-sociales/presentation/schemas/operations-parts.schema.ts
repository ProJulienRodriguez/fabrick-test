import { z } from 'zod';

const confirmation = z.union([z.boolean(), z.literal(1), z.literal(0), z.string()]).optional();
const identifiant = z.union([z.string().min(1), z.number().int()]);

/** Corps de POST /api/parts_historique_mvt/:id/devalider. */
export const DevaliderSchema = z.object({ motDePasse: z.string().optional() });

/** Corps de POST /api/parts_historique_mvt/supprimer (sélection de la liste). */
export const SuppressionSelectionSchema = z.object({
  ids: z.array(identifiant).max(10000),
  confirme: confirmation,
});

/** Corps de POST /api/parts_historique_mvt/arreter. */
export const ArreteSchema = z.object({
  date: z.string().max(30),
  confirme: confirmation,
  confirmeAnterieur: confirmation,
});

/** Paramètres de GET /api/parts_historique_mvt/export-ag : campagne facultative (absente = campagne en cours). */
export const ExportAgSchema = z.object({
  campagne: z.coerce.number().int().min(0).max(9999).optional(),
});

/** Paramètres de GET /api/parts_historique_mvt/controle-sur-dr (valeurs par défaut de l'écran : 4 et 10). */
export const ControleSurDrSchema = z.object({
  nombreRecoltes: z.coerce.number().int().optional(),
  partPourVolume: z.coerce.number().optional(),
  /** Identifiants d'apporteurs séparés par des virgules ; absent = tous. */
  apporteurs: z.string().max(100000).optional(),
});
