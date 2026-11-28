import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour SYS_Parametres_Version : colonnes connues seulement. */
export const SysParametresVersionInputSchema = z.object({
  "IDParametres_Version": field.optional(),
  "Numero_Version_Analyse": field.optional(),
  "AnalyseCuverieWDD": field.optional(),
  "Numero_Version_Logiciel": field.optional(),
  "Date_Sauvegarde": field.optional(),
});
