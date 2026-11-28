import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour SYS_PARAMETRES_AFFICHAGES_PRE_FILTRES : colonnes connues seulement. */
export const SysParametresAffichagesPreFiltresInputSchema = z.object({
  "IDSYS_PARAMETRES_AFFICHAGES_PRE_FILTRES": field.optional(),
  "TableHF_Lie": field.optional(),
  "Filtre": field.optional(),
});
