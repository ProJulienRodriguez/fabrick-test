import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour SITES_DISTILLERIES : colonnes connues seulement. */
export const SitesDistilleriesInputSchema = z.object({
  "IDSITES_DISTILLERIES": field.optional(),
  "CODE_SITE": field.optional(),
  "LIBELLE": field.optional(),
  "CODE_APPORT": field.optional(),
  "NOM_SITE": field.optional(),
  "ADRESSE1": field.optional(),
  "ADRESSE2": field.optional(),
  "CODEPOSTAL": field.optional(),
  "VILLE": field.optional(),
  "TELEPHONE1": field.optional(),
  "TELEPHONE2": field.optional(),
  "TELEPHONEPORTABLE": field.optional(),
  "TELECOPIE": field.optional(),
  "ADRESSEEMAIL": field.optional(),
  "ADRESSESITE": field.optional(),
  "CodeFRAgrimer": field.optional(),
  "GRPFRAgrimer": field.optional(),
  "INSE": field.optional(),
  "APE": field.optional(),
  "PPMCVI": field.optional(),
  "NUM_ACCISE": field.optional(),
  "NUM_TVA": field.optional(),
  "NUM_SIRET": field.optional(),
  "DATEHEURE_MODIFICATION": field.optional(),
  "IDDISTILLERIE_APPORTEUSE": field.optional(),
  "GENERATION_RELOGEMENT_ENTREE": field.optional(),
  "IDVITI_RECETTES_DOUANES": field.optional(),
  "Logo": field.optional(),
  "IDBANQUES": field.optional(),
});
