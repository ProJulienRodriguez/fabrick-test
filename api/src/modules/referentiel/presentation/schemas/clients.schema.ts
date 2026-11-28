import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour CLIENTS : colonnes connues seulement. */
export const ClientsInputSchema = z.object({
  "IDCLIENTS": field.optional(),
  "CODE": field.optional(),
  "RAISON_SOCIALE": field.optional(),
  "NOM": field.optional(),
  "PRENOM": field.optional(),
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
  "DATEHEURE_MODIFICATION": field.optional(),
  "PAYS": field.optional(),
  "NUM_TVA": field.optional(),
  "NUM_ACCISE": field.optional(),
});
