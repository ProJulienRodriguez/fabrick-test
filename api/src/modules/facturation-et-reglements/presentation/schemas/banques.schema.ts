import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour BANQUES : colonnes connues seulement. */
export const BanquesInputSchema = z.object({
  "IDBANQUES": field.optional(),
  "T4RIBBANQ": field.optional(),
  "T4RIBGUI": field.optional(),
  "T4RIBCPTE": field.optional(),
  "T4RIBCLE": field.optional(),
  "T4RIBTITU": field.optional(),
  "T4RIBNOMBANQ": field.optional(),
  "T4RIBADRBANQ": field.optional(),
  "T4RIBNO": field.optional(),
  "T4BICCodeBANQ": field.optional(),
  "T4BICCodeIsoPays": field.optional(),
  "T4BICLocalisation": field.optional(),
  "T4BICBranchCode": field.optional(),
  "T4IBANCodePays": field.optional(),
  "T4IBANCle": field.optional(),
  "T4IBANBBAN": field.optional(),
  "T4RUM": field.optional(),
  "T4RUMDATE": field.optional(),
  "T4FRST": field.optional(),
  "DATEHEURE_MODIFICATION": field.optional(),
  "NUM_CPT": field.optional(),
  "CODE_JOURNAL_CPT": field.optional(),
  "PREFIXE_CPT": field.optional(),
  "COMPTEUR_CPT": field.optional(),
  "Ville": field.optional(),
  "CodePostal": field.optional(),
  "IDPAYS": field.optional(),
});
