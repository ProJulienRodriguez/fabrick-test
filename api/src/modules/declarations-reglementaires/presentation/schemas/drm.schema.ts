import { z } from 'zod';
import { champInterrupteur } from '../../../../core/conversions';

const AAAAMM = z.string().regex(/^\d{6}$/, 'Le mois attendu est au format AAAAMM.');

/** Corps de controler-drm / generer-drm : mois (texte libre, contrôlé par [COM-R273]) et site saisis. */
export const DemandeDrmSchema = z.object({
  AAAAMM: z.union([z.string().max(20), z.number(), z.null()]).optional(),
  IDSITES_DISTILLERIES: z.union([z.string().max(20), z.number(), z.null()]).optional(),
});

/** Corps de generer-drm : mois et site, puis sous-entrepositaire, type de DRM, format et interrupteurs « Masquer ». */
export const DemandeGenerationDrmSchema = DemandeDrmSchema.extend({
  IDSOUS_ENTREPOSITAIRES: z.union([z.string().max(20), z.number(), z.null()]).optional(),
  tousSousEntrepositaires: z.boolean().optional(),
  typeDrm: z.number().int().min(1).max(3).optional(),
  typeEtat: z.number().int().min(0).max(20).optional(),
  masquerMatierePremiere: z.boolean().optional(),
  masquerAlcool: z.boolean().optional(),
  masquerProduitFini: z.boolean().optional(),
});

/** Corps de valider-depot-drm. */
export const ValidationDepotDrmSchema = z.object({
  moisAValider: AAAAMM.optional(),
  confirme: champInterrupteur.optional(),
});

/** Chaîne de requête de GET valider-depot-drm/question (mois choisi au calendrier, première clôture). */
export const QuestionValidationDepotDrmSchema = z.object({
  moisAValider: AAAAMM.optional(),
});

/** Corps de devalider-depot-drm. */
export const DevalidationDepotDrmSchema = z.object({
  motDePasse: z.string().max(200).optional(),
  confirme: champInterrupteur.optional(),
});
