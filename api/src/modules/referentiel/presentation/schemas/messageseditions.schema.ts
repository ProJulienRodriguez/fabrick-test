import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour MESSAGESEDITIONS : colonnes connues seulement. */
export const MessageseditionsInputSchema = z.object({
  "IdMessageEdition": field.optional(),
  "NoTable": field.optional(),
  "NoOrdre": field.optional(),
  "NomEtat": field.optional(),
  "TexteParametre": field.optional(),
  "TexteOfficiel": field.optional(),
  "TexteOfficielON": field.optional(),
  "TexteofficielModifie": field.optional(),
  "IdTypeMessage": field.optional(),
  "EnFctCritere": field.optional(),
  "IdCritGenRef": field.optional(),
});
