import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour GESTION_GROUPES_UTILISATEURS : colonnes connues seulement. */
export const GestionGroupesUtilisateursInputSchema = z.object({
  "IDGESTION_GROUPES_UTILISATEURS": field.optional(),
  "CodeGroupe": field.optional(),
  "Module": field.optional(),
  "Valide": field.optional(),
});
