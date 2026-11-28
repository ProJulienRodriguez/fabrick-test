import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour SYS_Parametres_Affichages_Defaut : colonnes connues seulement. */
export const SysParametresAffichagesDefautInputSchema = z.object({
  "IDParametres_Affichages_Defaut": field.optional(),
  "IDParametres_Affichages": field.optional(),
  "Utilisateurs": field.optional(),
});
