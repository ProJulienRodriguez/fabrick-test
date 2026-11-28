import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour MODELE_IMPORTAPPORT_ENTETE : colonnes connues seulement. */
export const ModeleImportapportEnteteInputSchema = z.object({
  "IDMODELE_IMPORTAPPORT_ENTETE": field.optional(),
  "CODE": field.optional(),
  "LIBELLE": field.optional(),
  "Format": field.optional(),
  "DelimiteurASCII": field.optional(),
  "FormatDate": field.optional(),
  "NbLigneEntete": field.optional(),
  "DATEHEURE_MODIFICATION": field.optional(),
  "DelimiteurClair": field.optional(),
  "CoefPoids": field.optional(),
  "CoefVolume": field.optional(),
});
