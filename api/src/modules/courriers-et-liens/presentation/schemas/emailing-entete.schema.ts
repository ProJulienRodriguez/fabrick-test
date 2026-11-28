import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour EMAILING_ENTETE : colonnes connues seulement. */
export const EmailingEnteteInputSchema = z.object({
  "IDEMAILING_ENTETE": field.optional(),
  "DATE": field.optional(),
  "HEURE": field.optional(),
  "LIBELLE": field.optional(),
  "OBJETDUMAIL": field.optional(),
  "CORPSDUMAIL": field.optional(),
  "LETTRESCOURRIER": field.optional(),
  "DEMANDEACCUSEDELECTURE": field.optional(),
  "DATEHEURE_MODIFICATION": field.optional(),
  "PIECEJOINTE_COMPLEMENTAIRE_NOM": field.optional(),
  "PIECEJOINTE_COMPLEMENTAIRE": field.optional(),
  "STATUTENVOI": field.optional(),
});
