import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour CONTACTS : colonnes connues seulement. */
export const ContactsInputSchema = z.object({
  "IDCONTACTS": field.optional(),
  "NOM": field.optional(),
  "PRENOM": field.optional(),
  "TELEPHONE1": field.optional(),
  "TELEPHONE2": field.optional(),
  "TELEPHONEPORTABLE": field.optional(),
  "ADRESSEEMAIL": field.optional(),
  "ENVOI_EMAILING": field.optional(),
  "IDCONTACT_FONCTION": field.optional(),
  "DATEHEURE_MODIFICATION": field.optional(),
  "ADRESSE1": field.optional(),
  "ADRESSE2": field.optional(),
  "CODEPOSTAL": field.optional(),
  "VILLE": field.optional(),
  "PAYS": field.optional(),
  "NUM_MANDAT": field.optional(),
  "OBSERVATIONS": field.optional(),
  "INVITATIONAG": field.optional(),
});
