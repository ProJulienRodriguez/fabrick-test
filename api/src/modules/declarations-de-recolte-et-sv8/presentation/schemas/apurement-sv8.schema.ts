import { z } from 'zod';

/** Nombre saisi : nombre ou texte numérique (formulaire) ; vide = 0 comme une rubrique numérique HFSQL. */
function versNombre(v: unknown): unknown {
  if (v === '' || v === null || v === undefined) return 0;
  if (typeof v === 'string') return Number(v.replace(',', '.'));
  return v;
}
const nombre = z.preprocess(versNombre, z.number().finite());
/** Nombre facultatif : absent (ou null) reste absent (la valeur est alors lue dans les paramètres). */
const nombreFacultatif = z.preprocess((v) => (v === undefined || v === null ? undefined : versNombre(v)), z.number().finite().optional());
const entier = z.preprocess((v) => (typeof v === 'string' ? Number(v) : v), z.number().int());
const controle = z.union([z.literal(-1), z.literal(0), z.literal(1), z.literal(2)]);

const LigneDetailSchema = z.object({
  IDSITES_DISTILLERIES: entier,
  libelleSite: z.string().default(''),
  TypeMLV: z.string(),
  KgTotal: nombre,
  HLTotal: nombre,
  HLAlcoolObtenu: nombre,
  ALCPTotal: nombre,
  NbApportSansDegre: nombre,
  GPSansDeg: nombre,
  RepSansDeg: nombre,
  NbApportNonAnalyse: nombre,
  GPNonAnalyse: nombre,
  controleTransfertsIn: controle,
  controleTransfertsOut: controle,
  controleAlcoolObtenu: controle,
});

const ApporteurSchema = z.object({
  IDAPPORTEURS: entier,
  RAISON_SOCIALE: z.string().default(''),
  CODE_APPORTEUR: z.string().default(''),
  rSV8: nombre,
  rDiffALCP_SV8: nombre,
  rDiffObtenu_SV8: nombre,
  rAffectable: nombre,
});

/** Paramètres de GET /api/alcool_obtenu/apurement-sv8 (site de travail, 0 = tous les sites). */
export const LectureApurementSchema = z.object({
  idSiteTravail: z.preprocess((v) => (v === undefined || v === '' ? 0 : Number(v)), z.number().int().min(0)),
});

const identifiantFacultatif = z.preprocess((v) => (v === undefined || v === '' ? 0 : Number(v)), z.number().int().min(0));

/** Paramètres de GET /api/alcool_obtenu/ajustement-sv8 (apporteur apuré, apporteur non apuré ; 0 = aucun). */
export const LectureAjustementSchema = z.object({
  idApporteurApure: identifiantFacultatif,
  idApporteurNonApure: identifiantFacultatif,
});

/** Corps de POST /api/alcool_obtenu/controler-apurement-sv8. */
export const ControleApurementSchema = z.object({
  idSiteTravail: entier.default(0),
  prctMin: nombreFacultatif,
  prctMax: nombreFacultatif,
  alcoolObtenuModifie: z.boolean().default(false),
  degresModifies: z.boolean().default(false),
  transfertsModifies: z.boolean().default(false),
  lignes: z.array(LigneDetailSchema).default([]),
  apporteurs: z.array(ApporteurSchema).default([]),
});

/** Corps de POST /api/alcool_obtenu/enregistrer-apurement-sv8. */
export const EnregistrementAlcoolObtenuSchema = z.object({
  lignes: z.array(
    z.object({
      IDSITES_DISTILLERIES: entier,
      TypeMLV: z.string(),
      HLAlcoolObtenu: nombre,
      DegreObtenu: nombre,
      DegreObtenuNonarrondi: nombre,
      modifie: z.boolean().default(false),
    }),
  ),
});

/** Corps de POST /api/alcool_obtenu/enregistrer-affectation-sv8. */
export const EnregistrementAffectationSchema = z.object({
  lignes: z.array(z.object({ IDSITES_DISTILLERIES: entier, TypeMLV: z.string(), repartitionEffectuee: z.boolean().default(false) })),
});

/** Corps de POST /api/apport_transfert_repartition/enregistrer. */
export const EnregistrementTransfertsSchema = z.object({
  transferts: z.array(
    z.object({
      IDAPPORT_TRANSFERT: entier,
      apportsLies: z.array(z.object({ IDAPPORTS: entier, POIDSNET: nombre, VOLUME: nombre, ALCP: nombre, ALCOOLOBTENU: nombre })),
    }),
  ),
});
