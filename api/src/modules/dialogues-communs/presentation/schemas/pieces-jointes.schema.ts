import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour Pieces_Jointes : colonnes connues seulement. */
export const PiecesJointesInputSchema = z.object({
  "IDPieces_Jointes": field.optional(),
  "Table_Liee": field.optional(),
  "IDEnreg_Liee": field.optional(),
  "Chemin_Partiel": field.optional(),
  "Nom_Fichier": field.optional(),
  "DateMaj": field.optional(),
  "Operateur": field.optional(),
});
