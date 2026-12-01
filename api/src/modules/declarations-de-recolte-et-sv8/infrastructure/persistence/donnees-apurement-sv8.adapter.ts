import { refusDeLaBase } from '../../../../core/persistence/refus-base';
import { executant } from '../../../../core/persistence/transaction-pg';
import { DonneesApurementSv8Port } from '../../application/ports/donnees-apurement-sv8.port';
import type { ApportSource, SourcesApurementSv8, TransfertSource } from '../../domain/rules/calculs-apurement-sv8';

const SOURCES_VIDES: SourcesApurementSv8 = { apports: [], transferts: [], sommesSv8: [], apporteurs: [], sites: [] };

/** Doublure du port « données de l'apurement SV8 » : données fixées (tests, démarrage sans base), vides par défaut. */
export class DonneesApurementSv8EnMemoire extends DonneesApurementSv8Port {
  readonly lectures: Array<{ campagne: number; idTypeApport: number }> = [];

  constructor(private readonly donnees: SourcesApurementSv8 = SOURCES_VIDES) {
    super();
  }

  async lire(campagne: number, idTypeApport: number): Promise<SourcesApurementSv8> {
    this.lectures.push({ campagne, idTypeApport });
    return this.donnees;
  }
}

type Ligne = Record<string, unknown>;
const nombre = (v: unknown): number => (v === null || v === undefined || v === '' ? 0 : Number(v));
const texte = (v: unknown): string => (v === null || v === undefined ? '' : String(v));
const date = (v: unknown): string | undefined => {
  if (v === null || v === undefined) return undefined;
  return v instanceof Date ? v.toISOString() : String(v);
};

const versApport = (l: Ligne): ApportSource => ({
  IDAPPORTS: nombre(l.IDAPPORTS),
  NUM_APPORT: texte(l.NUM_APPORT),
  DATE: date(l.DATE)?.slice(0, 10),
  IDAPPORTEURS: l.IDAPPORTEURS === null ? undefined : nombre(l.IDAPPORTEURS),
  IDSITES_DISTILLERIES: nombre(l.IDSITES_DISTILLERIES),
  IDPRODUITS: l.IDPRODUITS === null ? undefined : nombre(l.IDPRODUITS),
  TypeMLV: texte(l.TypeMLV),
  DEGRE: nombre(l.DEGRE),
  POIDSNET: nombre(l.POIDSNET),
  VOLUME: nombre(l.VOLUME),
  ALCP: nombre(l.ALCP),
  FLAGANALYSE: l.FLAGANALYSE === true,
  FLAG_FICTIF: l.FLAG_FICTIF === true,
  ID_REPARTION: nombre(l.ID_REPARTION),
  ALCOOLOBTENUHorsTransport: nombre(l.ALCOOLOBTENUHorsTransport),
});

const versTransfert = (l: Ligne): TransfertSource => ({
  IDAPPORT_TRANSFERT: nombre(l.IDAPPORT_TRANSFERT),
  LIBELLE: texte(l.LIBELLE),
  DATE_MVT: date(l.DATE_MVT),
  IDSITES_DISTILLERIES_ORIGINE: nombre(l.IDSITES_DISTILLERIES_ORIGINE),
  IDSITES_DISTILLERIES_DESTINATION: nombre(l.IDSITES_DISTILLERIES_DESTINATION),
  IDPRODUITS: l.IDPRODUITS === null ? undefined : nombre(l.IDPRODUITS),
  TypeMLV: texte(l.TypeMLV),
  POIDSNET: nombre(l.POIDSNET),
  VOLUME: nombre(l.VOLUME),
  ALCP: nombre(l.ALCP),
});

/**
 * Lecture sur la base (DEC-04, lecture sur données reprises), en attendant les surfaces publiques des modules
 * propriétaires. Mêmes critères que Charger_DonnesGlobales : campagne en cours, FLAGAPPORTANNULE = 0, IDAPPORT_TYPE =
 * paramètre TypeApport ; TypeMLV des transferts lu sur PRODUITS ; SV8 : SV8_VOLUME.ALCLIV <> 0, somme par apporteur
 * (Req_Somme_SV8, SQL absent : déduction).
 */
export class DonneesApurementSv8SurBase extends DonneesApurementSv8Port {
  async lire(campagne: number, idTypeApport: number): Promise<SourcesApurementSv8> {
    try {
      const base = executant();
      const apports = await base.query<Ligne>(
        `SELECT "IDAPPORTS", "NUM_APPORT", "DATE", "IDAPPORTEURS", "IDSITES_DISTILLERIES", "IDPRODUITS", "TypeMLV", "DEGRE",
           "POIDSNET", "VOLUME", "ALCP", "FLAGANALYSE", "FLAG_FICTIF", "ID_REPARTION", "ALCOOLOBTENUHorsTransport"
         FROM "APPORTS" WHERE "CAMPAGNE" = $1 AND COALESCE("FLAGAPPORTANNULE", FALSE) = FALSE AND "IDAPPORT_TYPE" = $2`,
        [campagne, idTypeApport],
      );
      const transferts = await base.query<Ligne>(
        `SELECT t."IDAPPORT_TRANSFERT", t."LIBELLE", t."DATE_MVT", t."IDSITES_DISTILLERIES_ORIGINE",
           t."IDSITES_DISTILLERIES_DESTINATION", t."IDPRODUITS", p."TypeMLV", t."POIDSNET", t."VOLUME", t."ALCP"
         FROM "APPORT_TRANSFERT" t LEFT JOIN "PRODUITS" p ON p."IDPRODUITS" = t."IDPRODUITS"
         WHERE t."CAMPAGNE" = $1 AND t."IDAPPORT_TYPE" = $2`,
        [campagne, idTypeApport],
      );
      const sv8 = await base.query<Ligne>(
        `SELECT "IDAPPORTEURS", SUM("ALCLIV") AS "ALCLIV" FROM "SV8_VOLUME"
         WHERE "CAMPAGNE" = $1 AND "ALCLIV" <> 0 AND "IDAPPORTEURS" IS NOT NULL GROUP BY "IDAPPORTEURS"`,
        [campagne],
      );
      const idsApporteurs = [
        ...new Set([...apports.rows.map((l) => nombre(l.IDAPPORTEURS)), ...sv8.rows.map((l) => nombre(l.IDAPPORTEURS))]),
      ].filter((id) => id > 0);
      const apporteurs = await base.query<Ligne>(
        `SELECT "IDAPPORTEURS", "RAISON_SOCIALE", "CODE_APPORTEUR", "NOCVI_EVV", "IDSITES_DISTILLERIES"
         FROM "APPORTEURS" WHERE "IDAPPORTEURS" = ANY($1::bigint[])`,
        [idsApporteurs],
      );
      const sites = await base.query<Ligne>('SELECT "IDSITES_DISTILLERIES", "LIBELLE" FROM "SITES_DISTILLERIES"');
      return {
        apports: apports.rows.map(versApport),
        transferts: transferts.rows.map(versTransfert),
        sommesSv8: sv8.rows.map((l) => ({ IDAPPORTEURS: nombre(l.IDAPPORTEURS), ALCLIV: nombre(l.ALCLIV) })),
        apporteurs: apporteurs.rows.map((l) => ({
          IDAPPORTEURS: nombre(l.IDAPPORTEURS),
          RAISON_SOCIALE: texte(l.RAISON_SOCIALE),
          CODE_APPORTEUR: texte(l.CODE_APPORTEUR),
          NOCVI_EVV: texte(l.NOCVI_EVV),
          IDSITES_DISTILLERIES: l.IDSITES_DISTILLERIES === null ? undefined : nombre(l.IDSITES_DISTILLERIES),
        })),
        sites: sites.rows.map((l) => ({ IDSITES_DISTILLERIES: nombre(l.IDSITES_DISTILLERIES), LIBELLE: texte(l.LIBELLE) })),
      };
    } catch (erreur) {
      throw refusDeLaBase(erreur);
    }
  }
}
