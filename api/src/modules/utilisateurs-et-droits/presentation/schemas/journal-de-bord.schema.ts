import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour JOURNAL_DE_BORD : colonnes connues seulement. */
export const JournalDeBordInputSchema = z.object({
  "IDJOURNAL_DE_BORD": field.optional(),
  "NumAction": field.optional(),
  "DateHeureLocale": field.optional(),
  "DateHeureServeur": field.optional(),
  "Libelle_Action": field.optional(),
  "Etape": field.optional(),
  "Divers1": field.optional(),
  "Divers2": field.optional(),
  "CheminAssocie": field.optional(),
  "Commentaire": field.optional(),
  "Utilisateur": field.optional(),
  "NomMachine": field.optional(),
  "Version": field.optional(),
});
