import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour GPU_HistoMdp : colonnes connues seulement. */
export const GpuHistoMdpInputSchema = z.object({
  "IDGPU_HistoMdp": field.optional(),
  "Login": field.optional(),
  "Date_Maj": field.optional(),
  "MotPasse1": field.optional(),
  "MotPasse2": field.optional(),
  "MotPasse3": field.optional(),
});
