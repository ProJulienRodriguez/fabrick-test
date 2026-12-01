import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour APPORTEURS_CONTACTS : colonnes connues seulement. */
export const ApporteursContactsInputSchema = z.object({
  "IDAPPORTEURS_CONTACTS": field.optional(),
  "IDCONTACTS": field.optional(),
  "IDAPPORTEURS": field.optional(),
  "DATEHEURE_MODIFICATION": field.optional(),
});

/** Identifiant d'une ligne existante : entier strictement positif (nombre ou texte). */
const identifiant = z.coerce.number().int().positive();

/** Corps de `associer` : l'apporteur de la fiche et les contacts choisis (Menu_CONTACTS_Modal). */
export const AssocierContactsSchema = z.object({
  IDAPPORTEURS: identifiant,
  IDCONTACTS: z.array(identifiant).min(1),
});
