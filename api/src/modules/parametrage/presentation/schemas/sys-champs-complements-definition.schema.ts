import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour SYS_CHAMPS_COMPLEMENTS_DEFINITION : colonnes connues seulement. */
export const SysChampsComplementsDefinitionInputSchema = z.object({
  "IDSYS_CHAMPS_COMPLEMENTS_DEFINITION": field.optional(),
  "Complement_Numero": field.optional(),
  "Table_Lie": field.optional(),
  "Nom_Champ": field.optional(),
  "Type_Champ": field.optional(),
  "Obligatoire": field.optional(),
  "Nombre_Caracteres": field.optional(),
  "Type_Majuscule": field.optional(),
  "Borne_Min": field.optional(),
  "Borne_Max": field.optional(),
  "Nombre_Chiffre_Avant_Virgule": field.optional(),
  "Nombre_Chiffre_Apres_Virgule": field.optional(),
  "Separateur_Millier": field.optional(),
  "Choix": field.optional(),
  "Commentaire": field.optional(),
  "ReporterValeur": field.optional(),
  "ValeurMultiCampagne": field.optional(),
  "CodeCorrespondance": field.optional(),
});
