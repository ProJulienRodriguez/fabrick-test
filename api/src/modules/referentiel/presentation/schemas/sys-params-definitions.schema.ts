import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour SYS_PARAMS_DEFINITIONS : colonnes connues seulement. */
export const SysParamsDefinitionsInputSchema = z.object({
  "IDSYS_PARAMS_DEFINITIONS": field.optional(),
  "Famille": field.optional(),
  "Clef": field.optional(),
  "Type_De_Valeur": field.optional(),
  "Type_De_Parametre": field.optional(),
  "Niveau_De_Deploiement": field.optional(),
  "Nombre_Decimale": field.optional(),
  "Titre": field.optional(),
  "Valeur_Par_Defaut": field.optional(),
  "Borne_Min": field.optional(),
  "Borne_Max": field.optional(),
  "Liste_Valeurs_Possibles": field.optional(),
  "Parametre_Systeme": field.optional(),
  "Commentaire": field.optional(),
  "PremierEnregistrementListe": field.optional(),
  "NumOrdre": field.optional(),
  "FiltreSupplementaireSiMultiSociete": field.optional(),
});
