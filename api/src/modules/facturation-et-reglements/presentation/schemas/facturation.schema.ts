import { z } from 'zod';

const drapeau = z.boolean().optional();
const identifiant = z.coerce.number().int().min(0);
const montant = z.coerce.number().default(0);

/** Corps de POST /api/factures_entetes/controler-prefacture (CONTRAT.md). */
export const ControlePrefactureSchema = z.object({
  IDPREFACTURES_ENTETES: identifiant.default(0),
  IDFACTURES_ENTETES: identifiant.default(0),
  NUM_PREFACTURE: z.string().max(11).default(''),
  TYPE: z.coerce.number().int().default(0),
  CAMPAGNE: z.coerce.number().int().default(0),
  DATE_PREFACTURE: z.string().max(10).nullable().default('').transform((v) => v ?? ''),
  IDAPPORTEURS: identifiant.nullable().default(0).transform((v) => v ?? 0),
  MONTANT_HT: montant,
  MONTANT_TVA: montant,
  MONTANT_TTC: montant,
  nombreLignes: z.coerce.number().int().min(0).default(0),
  detailsTva: z.array(z.object({ IDTVA_TAUX: identifiant, TVA_TAUX: z.coerce.number() })).max(1000).default([]),
  MONTANT_COLLECTE: montant,
  IDPREFACTURES_ENTETES_COLLECTE: identifiant.default(0),
});

/** Corps de POST /api/factures_entetes/generer (CONTRAT.md). */
export const GenererFactureSchema = z.object({
  IDPREFACTURES_ENTETES: z.coerce.number().int().min(1),
  confirmeAvertissements: drapeau,
});

/** Corps de POST /api/factures_entetes/generer-lot (CONTRAT.md). */
export const PassageEnFacturesSchema = z.object({
  IDPREFACTURES_ENTETES: z.array(identifiant).max(10000).default([]),
  IDAPPORTEURS: z.array(identifiant).max(10000).default([]),
  confirme: drapeau,
});
