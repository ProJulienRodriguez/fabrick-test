import { z } from 'zod';
import { reponseOui } from './actions-affichages.schema';

/** Corps de POST /api/societe/fin-de-campagne (CONTRAT.md). */
export const FinDeCampagneSchema = z.object({
  IdSocieteSoc: z.union([z.string().min(1), z.number().int()]).transform(String),
  confirme: reponseOui,
  confirmeIrreversible: reponseOui,
  confirmeRecalculEngagement: reponseOui,
  motDePasse: z.string().optional(),
});
