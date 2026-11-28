import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour APPORT_TYPE : colonnes connues seulement. */
export const ApportTypeInputSchema = z.object({
  "IDAPPORT_TYPE": field.optional(),
  "CODE": field.optional(),
  "LIBELLE": field.optional(),
  "IDAPPORT_FAMILLE": field.optional(),
  "REGL": field.optional(),
  "SANSCONTRAT": field.optional(),
  "TVP": field.optional(),
  "TVM": field.optional(),
  "TDP": field.optional(),
  "TCLIENTX": field.optional(),
  "TAP": field.optional(),
  "TAM": field.optional(),
  "OBSERVATION": field.optional(),
  "MODEECH": field.optional(),
  "BPDAPP": field.optional(),
  "NBRMOIS": field.optional(),
  "NBRJOURS": field.optional(),
  "DTECH": field.optional(),
  "TAUXR": field.optional(),
  "TAUXP": field.optional(),
  "DATEHEURE_MODIFICATION": field.optional(),
  "CodeFrAgriMer": field.optional(),
  "CodeFrAgriMerTypeVin": field.optional(),
  "APPORTPERIODEDEBUT": field.optional(),
  "APPORTPERIODEFIN": field.optional(),
  "APPORTANNEEDEBUT": field.optional(),
  "APPORTANNEEFIN": field.optional(),
});
