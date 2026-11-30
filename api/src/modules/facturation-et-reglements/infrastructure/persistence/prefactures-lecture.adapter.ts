import type { QueryResultRow } from 'pg';
import { refusDeLaBase } from '../../../../core/persistence/refus-base';
import { executant } from '../../../../core/persistence/transaction-pg';
import { PrefacturesLecturePort, type SelectionPrefactures } from '../../application/ports/prefactures-lecture.port';
import type { DetailTvaPrefacture, PrefactureAFacturer } from '../../domain/prefacture-a-facturer';

async function lire<R extends QueryResultRow>(sql: string, params: unknown[], table: string): Promise<R[]> {
  try {
    return (await executant().query<R>(sql, params)).rows;
  } catch (erreur) {
    throw refusDeLaBase(erreur, 'ecriture', table);
  }
}

type Brut = string | number | null;

interface LigneEntete {
  IDPREFACTURES_ENTETES: Brut;
  NUM_PREFACTURE: string | null;
  TYPE: Brut;
  CAMPAGNE: Brut;
  DATE_PREFACTURE: string | null;
  IDAPPORTEURS: Brut;
  MONTANT_HT: Brut;
  MONTANT_TVA: Brut;
  MONTANT_TTC: Brut;
  NB_LIGNES: Brut;
}

/** Valeur numérique lue (BIGINT et NUMERIC arrivent en texte) ; NULL (« aucun ») vaut 0, comme le lien vide HFSQL. */
const nombre = (valeur: Brut): number => (valeur === null ? 0 : Number(valeur));

const ENTETE =
  'SELECT p."IDPREFACTURES_ENTETES", p."NUM_PREFACTURE", p."TYPE", p."CAMPAGNE", ' +
  'to_char(p."DATE_PREFACTURE", \'YYYY-MM-DD\') AS "DATE_PREFACTURE", p."IDAPPORTEURS", p."MONTANT_HT", p."MONTANT_TVA", ' +
  'p."MONTANT_TTC", (SELECT COUNT(*) FROM "PREFACTURES_LIGNES" l WHERE l."IDPREFACTURES_ENTETES" = p."IDPREFACTURES_ENTETES") AS "NB_LIGNES" ' +
  'FROM "PREFACTURES_ENTETES" p';

/** Lectures sur la base (tables PREFACTURES_*, TVA_TAUX, SOCIETE, FACTURES_ENTETES de database/schema.sql). */
export class PrefacturesLectureSurBase extends PrefacturesLecturePort {
  async prefacture(id: number): Promise<PrefactureAFacturer | undefined> {
    const lignes = await lire<LigneEntete>(`${ENTETE} WHERE p."IDPREFACTURES_ENTETES" = $1`, [id], 'PREFACTURES_ENTETES');
    return (await this.avecDetails(lignes))[0];
  }

  async tauxEnVigueur(ids: readonly number[]): Promise<Map<number, number>> {
    if (ids.length === 0) return new Map();
    const lignes = await lire<{ IDTVA_TAUX: Brut; TAUX: Brut }>(
      'SELECT "IDTVA_TAUX", "TAUX" FROM "TVA_TAUX" WHERE "IDTVA_TAUX" = ANY($1::bigint[])',
      [ids],
      'TVA_TAUX',
    );
    return new Map(lignes.map((l) => [nombre(l.IDTVA_TAUX), nombre(l.TAUX)]));
  }

  async campagneEnCours(): Promise<number | undefined> {
    const lignes = await lire<{ CampagneEnCours: Brut }>('SELECT "CampagneEnCours" FROM "SOCIETE" ORDER BY "IdSocieteSoc" LIMIT 1', [], 'SOCIETE');
    const valeur = lignes[0]?.CampagneEnCours;
    return valeur === undefined || valeur === null ? undefined : Number(valeur);
  }

  async prefacturesNonFacturees(selection: SelectionPrefactures): Promise<PrefactureAFacturer[]> {
    const lignes = await lire<LigneEntete>(
      `${ENTETE} WHERE p."CAMPAGNE" = $1 ` +
        'AND NOT EXISTS (SELECT 1 FROM "FACTURES_ENTETES" f WHERE f."IDPREFACTURES_ENTETES" = p."IDPREFACTURES_ENTETES") ' +
        'AND (cardinality($2::bigint[]) = 0 OR p."IDPREFACTURES_ENTETES" = ANY($2::bigint[])) ' +
        'AND (cardinality($3::bigint[]) = 0 OR p."IDAPPORTEURS" = ANY($3::bigint[])) ' +
        'ORDER BY p."IDPREFACTURES_ENTETES"',
      [selection.campagne, [...selection.idsPrefactures], [...selection.idsApporteurs]],
      'PREFACTURES_ENTETES',
    );
    return this.avecDetails(lignes);
  }

  /** Éclaté TVA (PREFACTURES_TVA_DETAIL) des préfactures lues. */
  private async avecDetails(lignes: readonly LigneEntete[]): Promise<PrefactureAFacturer[]> {
    if (lignes.length === 0) return [];
    const ids = lignes.map((l) => nombre(l.IDPREFACTURES_ENTETES));
    const details = await lire<{ IDPREFACTURES_ENTETES: Brut; IDTVA_TAUX: Brut; TVA_TAUX: Brut }>(
      'SELECT "IDPREFACTURES_ENTETES", "IDTVA_TAUX", "TVA_TAUX" FROM "PREFACTURES_TVA_DETAIL" WHERE "IDPREFACTURES_ENTETES" = ANY($1::bigint[]) ' +
        'ORDER BY "IDPREFACTURES_TVA_DETAIL"',
      [ids],
      'PREFACTURES_TVA_DETAIL',
    );
    const parPrefacture = new Map<number, DetailTvaPrefacture[]>();
    for (const d of details) {
      const id = nombre(d.IDPREFACTURES_ENTETES);
      parPrefacture.set(id, [...(parPrefacture.get(id) ?? []), { IDTVA_TAUX: nombre(d.IDTVA_TAUX), TVA_TAUX: nombre(d.TVA_TAUX) }]);
    }
    return lignes.map((l) => ({
      IDPREFACTURES_ENTETES: nombre(l.IDPREFACTURES_ENTETES),
      NUM_PREFACTURE: l.NUM_PREFACTURE ?? '',
      TYPE: nombre(l.TYPE),
      CAMPAGNE: nombre(l.CAMPAGNE),
      DATE_PREFACTURE: l.DATE_PREFACTURE ?? '',
      IDAPPORTEURS: nombre(l.IDAPPORTEURS),
      MONTANT_HT: nombre(l.MONTANT_HT),
      MONTANT_TVA: nombre(l.MONTANT_TVA),
      MONTANT_TTC: nombre(l.MONTANT_TTC),
      nombreLignes: nombre(l.NB_LIGNES),
      detailsTva: parPrefacture.get(nombre(l.IDPREFACTURES_ENTETES)) ?? [],
      // Membres de Génération des préfactures, sans objet pour une préfacture enregistrée.
      MONTANT_COLLECTE: 0,
      IDPREFACTURES_ENTETES_COLLECTE: 0,
    }));
  }
}

/** Lectures en mémoire : démarrage sans base et tests (données fournies à la construction). */
export class PrefacturesLectureEnMemoire extends PrefacturesLecturePort {
  constructor(
    private readonly prefactures: readonly PrefactureAFacturer[] = [],
    private readonly taux: ReadonlyMap<number, number> = new Map(),
    private readonly campagne: number | undefined = undefined,
    /** Préfactures déjà facturées (FACTURES_ENTETES), exclues de la sélection CO-FA-02. */
    private readonly facturees: () => Promise<ReadonlySet<number>> = async () => new Set(),
  ) {
    super();
  }

  async prefacture(id: number): Promise<PrefactureAFacturer | undefined> {
    return this.prefactures.find((p) => p.IDPREFACTURES_ENTETES === id);
  }

  async tauxEnVigueur(ids: readonly number[]): Promise<Map<number, number>> {
    return new Map(ids.filter((id) => this.taux.has(id)).map((id) => [id, this.taux.get(id) as number]));
  }

  async campagneEnCours(): Promise<number | undefined> {
    return this.campagne;
  }

  async prefacturesNonFacturees(selection: SelectionPrefactures): Promise<PrefactureAFacturer[]> {
    const facturees = await this.facturees();
    return this.prefactures.filter(
      (p) =>
        p.CAMPAGNE === selection.campagne &&
        !facturees.has(p.IDPREFACTURES_ENTETES) &&
        (selection.idsPrefactures.length === 0 || selection.idsPrefactures.includes(p.IDPREFACTURES_ENTETES)) &&
        (selection.idsApporteurs.length === 0 || selection.idsApporteurs.includes(p.IDAPPORTEURS)),
    );
  }
}
