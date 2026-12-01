import { z } from 'zod';

/** Corps de POST /api/email_editon/ecrire (Préparation d'un E-Mail › Valider). Longueurs de database/schema.sql. */
export const RedactionEmailSchema = z.object({
  ReferenceEtat: z.string().max(10),
  Objetemail: z.string().max(100).default(''),
  CorpsEmail: z.string().default(''),
});
