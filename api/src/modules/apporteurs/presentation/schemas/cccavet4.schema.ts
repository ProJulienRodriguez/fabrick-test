import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour CCCAVET4 : colonnes connues seulement. */
export const Cccavet4InputSchema = z.object({
  "IDCCCAVET4": field.optional(),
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
  "IDAPPORTEURS": field.optional(),
  "DATEHEURE_MODIFICATION": field.optional(),
  "CodePostal": field.optional(),
  "Ville": field.optional(),
  "IDPAYS": field.optional(),
  "AdresseSpecifique": field.optional(),
});

/** Corps de `maj-rib` et de `cle-bban` : IBAN saisi (code pays et BBAN). */
export const IbanSaisiSchema = z.object({
  "T4IBANCodePays": field.optional(),
  "T4IBANBBAN": field.optional(),
});

/** Corps de `cle-rib` : R.I.B. saisi (code banque, code guichet, numéro de compte). */
export const RibSaisiSchema = z.object({
  "T4RIBBANQ": field.optional(),
  "T4RIBGUI": field.optional(),
  "T4RIBCPTE": field.optional(),
});
