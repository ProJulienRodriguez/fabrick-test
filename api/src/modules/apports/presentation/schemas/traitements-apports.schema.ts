import { z } from 'zod';

/** Identifiant d'apport : entier positif, en nombre ou en texte. */
const identifiant = z.union([z.number().int().positive(), z.string().regex(/^\d+$/)]);
const selection = z.array(identifiant).max(5000);
const nombre = z.coerce.number().finite();

/** POST /api/apports/supprimer. */
export const SuppressionApportsSchema = z.object({
  ids: selection,
  admin: z.boolean().default(false),
  motDePasse: z.string().optional(),
  confirmeFactures: z.boolean().optional(),
  confirmeOperation: z.boolean().optional(),
  confirmeRepartition: z.boolean().optional(),
  confirmeDrm: z.boolean().optional(),
  confirme: z.boolean().optional(),
});

/** POST /api/apports/zone-viticole. */
export const ZoneViticoleSchema = z.object({
  ids: selection,
  IDZONE_VITICOLE: z.coerce.number().int().default(0),
  confirme: z.boolean().optional(),
});

/** POST /api/apports/degres. */
export const AffectationDegreSchema = z.object({
  ids: selection,
  degre: nombre,
  motDePasse: z.string().optional(),
});

/** POST /api/apports/bonification-degre. */
export const BonificationSchema = z.object({
  apporteurs: z
    .array(
      z.object({
        codeApporteur: z.string().optional(),
        raisonSociale: z.string().optional(),
        alcpTotal: nombre,
        alcpBonif: nombre,
        degreMoyen: nombre.optional(),
        degreBonifMoyen: nombre.optional(),
        apports: z.array(z.object({ idApport: identifiant, degreBonif: nombre })).max(5000),
      }),
    )
    .max(5000),
  confirme: z.boolean().optional(),
});

/** POST /api/apports/repartition-cave-groupement. */
export const RepartitionSchema = z.object({
  IDAPPORT_TYPE: z.coerce.number().int().default(0),
  typeRepartition: z.coerce.number().int().default(0),
  groupements: z
    .array(
      z.object({
        sel: z.boolean(),
        libelleSite: z.string().optional(),
        raisonSociale: z.string().optional(),
        idTransporteurs: z.coerce.number().int().optional(),
      }),
    )
    .max(5000),
  confirme: z.boolean().optional(),
});

/** POST /api/apports/preparer-creation. */
export const PreparationCreationSchema = z.object({
  IDSITES_DISTILLERIES: z.coerce.number().int().nullable().optional(),
  IDAPPORT_TYPE: z.coerce.number().int().nullable().optional(),
  TypeMLV: z.string().nullable().optional(),
  DATE: z.string().nullable().optional(),
});
