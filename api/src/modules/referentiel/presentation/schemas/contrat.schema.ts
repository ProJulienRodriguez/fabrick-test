import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour CONTRAT : colonnes connues seulement. */
export const ContratInputSchema = z.object({
  "IDCONTRAT": field.optional(),
  "IDAPPORT_TYPE": field.optional(),
  "IDAPPORTEURS": field.optional(),
  "DATEHEURE_MODIFICATION": field.optional(),
  "NUMC": field.optional(),
  "DATEC": field.optional(),
  "IDTYPEVIN": field.optional(),
  "IDZONE_VITICOLE": field.optional(),
  "VOLS": field.optional(),
  "DEGS": field.optional(),
  "APS": field.optional(),
  "VOLE": field.optional(),
  "AVANCE": field.optional(),
  "OBSERVATION": field.optional(),
  "APURE": field.optional(),
  "APURECONF": field.optional(),
  "DATEECHP": field.optional(),
  "FLFACTURE": field.optional(),
  "FLAVANCE": field.optional(),
  "CAMPAGNE": field.optional(),
  "TypeMLV": field.optional(),
  "IDSITES_DISTILLERIES": field.optional(),
  "VOLSI": field.optional(),
  "DEGSI": field.optional(),
  "APSI": field.optional(),
  "TRANCHE": field.optional(),
});
