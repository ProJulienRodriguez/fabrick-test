/*
 * Factures d'un virement (Fiche virement.Affiche_Facture, docs/origine/fiche_virements.md l. 860-936) : lignes du
 * tableau des factures, lues par les ressources des factures, préfactures et RIB.
 */
import type { Cccavet4 } from '../../../entities/cccavet4';
import type { FacturesEntetes } from '../../../entities/factures-entetes';
import type { PrefacturesEntetes } from '../../../entities/prefactures-entetes';

export interface LigneFactureVirement {
  idFacture: number;
  prefacture: PrefacturesEntetes | undefined;
  facture: FacturesEntetes;
  rib: Cccavet4 | undefined;
  /** Colonne OK : la facture est retenue dans le virement. */
  retenue: boolean;
}

export interface FiltreFacturesVirement {
  creation: boolean;
  idVirement?: number;
  idModeReglement?: number;
  du?: string;
  au?: string;
  /** Sel_Type : type de préfacture (0 : tous). */
  type: number;
  /** Site, quand la comptabilité est tenue par site. */
  idSite?: number;
  /** Préfactures choisies par « Sélection sur factures » (vide : toutes). */
  idsPrefactures: number[];
}

function dansPeriode(date: string | undefined, du: string | undefined, au: string | undefined): boolean {
  const jour = (date ?? '').slice(0, 10);
  if (du && jour < du) return false;
  return !(au && jour > au);
}

/** En création : facture non payée, sans virement, TTC > 0, du mode de règlement, de la période, du type, des préfactures choisies. */
function retenueEnCreation(facture: FacturesEntetes, prefacture: PrefacturesEntetes | undefined, filtre: FiltreFacturesVirement): boolean {
  if (!prefacture || facture.PAYEE || (facture.IDVIREMENTS ?? 0) !== 0) return false;
  if ((prefacture.MONTANT_TTC ?? 0) <= 0) return false;
  if (filtre.idModeReglement !== undefined && prefacture.IDMODE_REGLEMENT !== filtre.idModeReglement) return false;
  if (!dansPeriode(facture.DATE_FACTURE, filtre.du, filtre.au)) return false;
  if (filtre.type !== 0 && prefacture.TYPE !== filtre.type) return false;
  if (filtre.idSite !== undefined && prefacture.IDSITES_DISTILLERIES !== filtre.idSite) return false;
  return filtre.idsPrefactures.length === 0 || filtre.idsPrefactures.includes(prefacture.IDPREFACTURES_ENTETES ?? 0);
}

/** Premier RIB de l'apporteur, par n° d'ordre (clé IDAPPORTEURST4RIBNO). */
function premierRib(ribs: Cccavet4[], idApporteur: number | undefined): Cccavet4 | undefined {
  return ribs
    .filter((rib) => rib.IDAPPORTEURS === idApporteur)
    .sort((a, b) => String(a.T4RIBNO ?? '').localeCompare(String(b.T4RIBNO ?? '')))[0];
}

/**
 * Lignes du tableau : en création, les factures à régler (RIB : premier RIB de l'apporteur) ; sinon, les factures du
 * virement (RIB de la facture). Une ligne sans RIB ou de TTC nul ou négatif n'est pas retenue (l. 925-931).
 */
export function lignesFacturesVirement(
  factures: FacturesEntetes[],
  prefactures: PrefacturesEntetes[],
  ribs: Cccavet4[],
  filtre: FiltreFacturesVirement,
): LigneFactureVirement[] {
  const parId = new Map(prefactures.map((p) => [p.IDPREFACTURES_ENTETES, p]));
  return factures
    .map((facture) => ({ facture, prefacture: parId.get(facture.IDPREFACTURES_ENTETES) }))
    .filter(({ facture, prefacture }) => (filtre.creation ? retenueEnCreation(facture, prefacture, filtre) : facture.IDVIREMENTS === filtre.idVirement))
    .map(({ facture, prefacture }) => {
      const rib = filtre.creation ? premierRib(ribs, prefacture?.IDAPPORTEURS) : ribs.find((r) => r.IDCCCAVET4 === facture.IDCCCAVET4);
      const retenue = rib !== undefined && (prefacture?.MONTANT_TTC ?? 0) > 0;
      return { idFacture: facture.IDFACTURES_ENTETES ?? 0, facture, prefacture, rib, retenue };
    });
}

/** Libellé du type de préfacture (DECODE de Renvoyer_SQL_ListeSelection, docs/origine/procedures-7.md l. 426). */
export function libelleTypePrefacture(type: number | undefined): string {
  if (type === 1) return 'Collecte';
  if (type === 2) return 'Apport';
  if (type === 3) return 'Manuel';
  return '';
}
