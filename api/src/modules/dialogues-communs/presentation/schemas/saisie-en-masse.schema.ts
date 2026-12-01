import { z } from 'zod';

/** Identifiant ou entier : nombre ou texte de nombre entier (« 100 »). */
const entierSaisi = z.union([z.number().int(), z.string().regex(/^-?\d+$/)]);
/** Décimal : nombre, texte décimal (« 12.5 ») ou vide ; la précision est gardée (DEC-33). */
const decimalSaisi = z.union([z.number(), z.string().regex(/^-?\d*(?:\.\d*)?$/), z.null()]).optional();
/** Indicateur Oui/Non. */
const indicateur = z.union([z.boolean(), z.literal('true'), z.literal('false')]).optional().transform((v) => v === true || v === 'true');

/** Chaîne de requête des grilles de saisie en masse : apporteur (0 = tous) et campagne (0 = toutes). */
export const FiltreSaisieSchema = z.object({
  IDAPPORTEURS: z.coerce.number().int().default(0),
  CAMPAGNE: z.coerce.number().int().default(0),
});

/** Corps de POST /api/base_paiement_collecte/saisie (ligne de ZI_COLLECTE). */
export const SaisieCollecteSchema = z.object({
  IDBASE_PAIEMENT_COLLECTE: entierSaisi.optional(),
  IDAPPORTEURS: entierSaisi,
  CAMPAGNE: entierSaisi,
  ALCOOL: decimalSaisi,
  TARIF: decimalSaisi,
  MONTANT: decimalSaisi,
});

/** Corps de POST /api/declaration_recolte/saisie (ligne de la grille des déclarations de ZI_DR_SV8). */
export const SaisieDeclarationSchema = z.object({
  IDDECLARATION_RECOLTE: entierSaisi.optional(),
  IDAPPORTEURS: entierSaisi,
  CAMPAGNE: entierSaisi,
  VOLUME: decimalSaisi,
  DEGRE: decimalSaisi,
  VOLUME_LIES: decimalSaisi,
  SURFACE: decimalSaisi,
  ALCOOL_EN_FRANCHISE: decimalSaisi,
  RENDEMENT_KG_HL: decimalSaisi,
  ALCOOL_APPORTE_AILLEURS: decimalSaisi,
  VOLUME_SV8: decimalSaisi,
  VOLUME_SV8_MODIFIE: indicateur,
  ALCOOL_SV8: decimalSaisi,
  ALCOOL_SV8_MODIFIE: indicateur,
});

/** Corps de POST /api/sv8_volume/voir. */
export const DetailSv8Schema = z.object({
  IDAPPORTEURS: z.coerce.number().int(),
  CAMPAGNE: z.coerce.number().int(),
});

/** Corps de POST /api/sv8_volume/zone (choix de la zone viticole de l'apporteur). */
export const ChangerZoneSchema = DetailSv8Schema.extend({
  IDZONE_VITICOLE: z.coerce.number().int(),
});

/** Corps de POST /api/sv8_volume/saisie (ligne de la grille SV8 de ZI_DR_SV8). */
export const SaisieLigneSv8Schema = z.object({
  IDSV8_VOLUME: entierSaisi.optional(),
  IDAPPORTEURS: entierSaisi,
  CAMPAGNE: entierSaisi,
  IDSV8_PRODUIT: entierSaisi.optional(),
  IDZONE_VITICOLE: entierSaisi.optional(),
  HLPRO: decimalSaisi,
  TAUX: decimalSaisi,
  ALCLIV: decimalSaisi,
  HLTOTAUX: decimalSaisi,
});

/** Chaîne de requête de GET /api/sv8_volume/taux. */
export const TauxSv8Schema = z.object({
  IDZONE_VITICOLE: z.coerce.number().int().default(0),
  IDSV8_PRODUIT: z.coerce.number().int().default(0),
  HLPRO: decimalSaisi,
  TAUX: decimalSaisi,
  ALCLIV: decimalSaisi,
});

/** Chaîne de requête de GET /api/pieces_jointes/liees. */
export const PiecesLieesSchema = z.object({
  Table_Liee: z.string().min(1),
  IDEnreg_Liee: z.coerce.number().int(),
});

/** Corps de POST /api/pieces_jointes/liees : la grille Table_Piece_Jointe entière. */
export const EnregistrerPiecesLieesSchema = PiecesLieesSchema.extend({
  lignes: z.array(
    z.object({
      IDPieceJointe: z.coerce.number().int().default(0),
      Chemin_Partiel: z.string(),
      Fichier: z.string(),
    }),
  ),
});
