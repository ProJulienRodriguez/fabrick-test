import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour SYS_Parametres_Affichages : colonnes connues seulement. */
export const SysParametresAffichagesInputSchema = z.object({
  "IDParametres_Affichages": field.optional(),
  "Code_Parametres_Affichages": field.optional(),
  "TableHF_Lie": field.optional(),
  "Utilisateurs": field.optional(),
  "Colonnes": field.optional(),
  "Tris": field.optional(),
  "Coeff_Hauteur_Ligne": field.optional(),
  "Couleurs": field.optional(),
  "Filtre": field.optional(),
  "Regroupement": field.optional(),
});
