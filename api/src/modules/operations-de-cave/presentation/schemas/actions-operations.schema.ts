import { z } from 'zod';
import { OperationsEntetesInputSchema } from './operations-entetes.schema';
import { OperationsLignesInputSchema } from './operations-lignes.schema';

const drapeau = z.boolean().optional();

const LigneSchema = OperationsLignesInputSchema.extend({ SAISIE_PAR_OPERATEUR: drapeau });

/** Corps de POST /api/operations_entetes/controler et /valider (CONTRAT.md). */
export const DemandeOperationSchema = z.object({
  entete: OperationsEntetesInputSchema,
  lignesEntrees: z.array(LigneSchema).default([]),
  lignesSorties: z.array(LigneSchema).default([]),
  CODE_SOUS_ENTREPOSITAIRE: z.string().optional(),
  CODE_SOUS_ENTREPOSITAIRE_EXTERNE: z.string().optional(),
  GENERATION_RELOGEMENT_ENTREE: drapeau,
  confirmeAvertissements: drapeau,
  confirme: drapeau,
});

/** Corps de POST /api/stocks_produits/recalculer (CONTRAT.md). */
export const DemandeRecalculSchema = z.object({
  dateHeure: z.string().max(32).optional(),
  confirme: drapeau,
});

/** Corps de POST /api/operations_entetes/:id/supprimer (CONTRAT.md). */
export const DemandeSuppressionSchema = z.object({
  motDePasse: z.string().optional(),
  confirmeCompteurs: drapeau,
  confirme: drapeau,
  confirmeIrreversible: drapeau,
});
