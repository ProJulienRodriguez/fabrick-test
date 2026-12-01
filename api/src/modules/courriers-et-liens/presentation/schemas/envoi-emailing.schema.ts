import { z } from 'zod';
import { champInterrupteur } from '../../../../core/conversions';

const identifiant = z.union([z.number().int().positive(), z.string().regex(/^\d+$/)]);
const caseCochee = champInterrupteur.transform((valeur) => valeur === true).default(false);

/** Corps de POST /api/emailing_entete/envoyer : courriel, mode d'envoi, cases cochées de l'onglet « Envois par E-Mailing ». */
export const EnvoiEmailingSchema = z.object({
  IDEMAILING_ENTETE: identifiant,
  modeEnvoi: z.union([z.literal(1), z.literal(2), z.literal(3)]),
  lignes: z
    .array(
      z.object({
        IDEMAILING_DETAIL: identifiant,
        adresse1: caseCochee,
        adresse2: caseCochee,
        adresse3: caseCochee,
      }),
    )
    .max(10000)
    .default([]),
});
