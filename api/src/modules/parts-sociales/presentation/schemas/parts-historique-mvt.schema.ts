import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour PARTS_HISTORIQUE_MVT : colonnes connues seulement. */
export const PartsHistoriqueMvtInputSchema = z.object({
  "IDPARTS_HISTORIQUE": field.optional(),
  "CAMPAGNE": field.optional(),
  "NUM_ORDRE": field.optional(),
  "NUM_FOLIO": field.optional(),
  "DATE_MVT": field.optional(),
  "IDPARTS_CODEMVT": field.optional(),
  "IDPARTS_TYPE": field.optional(),
  "IDAPPORTEURS": field.optional(),
  "DEBIT": field.optional(),
  "CREDIT": field.optional(),
  "LIBELLE": field.optional(),
  "OBSERVATION": field.optional(),
  "IDAPPORTEURS_CONTREPARTIE": field.optional(),
  "MOUVEMENT_VALIDE": field.optional(),
  "DATEHEURE_MODIFICATION": field.optional(),
});
