import { z } from 'zod';
import { champInterrupteur } from '../../../../core/conversions';

/** Corps de POST /api/recalcul_stocks/valider (Recalcul des stocks › Valider). */
export const DemandeRecalculDesStocksSchema = z.object({
  /** Sel_Periode : 1 depuis la première opération, 2 depuis un inventaire. */
  periode: z.union([z.literal(1), z.literal(2)]),
  /** Inventaire de départ..ValeurMémorisée : identifiant de l'inventaire, absent ou null si aucun. */
  idInventaire: z.union([z.number().int(), z.null()]).optional(),
  confirme: champInterrupteur.optional(),
});
