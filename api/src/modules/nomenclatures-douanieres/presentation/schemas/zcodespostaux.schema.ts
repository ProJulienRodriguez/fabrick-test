import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour ZCODESPOSTAUX : colonnes connues seulement. */
export const ZcodespostauxInputSchema = z.object({
  "IDZCODESPOSTAUX": field.optional(),
  "CodePostal": field.optional(),
  "Ville": field.optional(),
  "Departement": field.optional(),
  "Region": field.optional(),
  "Commune": field.optional(),
  "Arrondissement": field.optional(),
  "Canton": field.optional(),
  "ChefLieu": field.optional(),
  "CDC": field.optional(),
  "FlagCommune": field.optional(),
});

/** Chaîne de requête de GET /zcodespostaux/par-code-postal : le code postal saisi (vide : aucune ville). */
export const VillesDuCodePostalSchema = z.object({
  codePostal: z.string().max(10).optional(),
});

/** Chaîne de requête de GET /zcodespostaux/controle-ville : ville affichée et code postal saisi. */
export const ControleVilleSchema = z.object({
  ville: z.string().max(32).optional(),
  codePostal: z.string().max(10).optional(),
});
