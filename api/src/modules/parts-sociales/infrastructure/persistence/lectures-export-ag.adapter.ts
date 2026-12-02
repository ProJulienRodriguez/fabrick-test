import type { QueryResultRow } from 'pg';
import { refusDeLaBase } from '../../../../core/persistence/refus-base';
import { executant } from '../../../../core/persistence/transaction-pg';
import { LecturesExportAgPort } from '../../application/ports/lectures-export-ag.port';
import type { PartsHistoriqueMvtRepository } from '../../application/ports/parts-historique-mvt.repository';
import type { ApporteurExport, ContactApporteur, SommeApports } from '../../domain/rules/export-ag';

async function lire<R extends QueryResultRow>(sql: string, params: unknown[], table: string): Promise<R[]> {
  try {
    return (await executant().query<R>(sql, params)).rows;
  } catch (erreur) {
    throw refusDeLaBase(erreur, 'ecriture', table);
  }
}

const texte = (valeur: unknown): string => (valeur === null || valeur === undefined ? '' : String(valeur));
const nombre = (valeur: unknown): number => Number(valeur ?? 0) || 0;

/** POUR TOUT APPORTEURS SUR CODE_APPORTEUR (fen_parts_export_ag.md l. 368) : tous les apporteurs, par code. */
const SQL_APPORTEURS =
  'SELECT "IDAPPORTEURS", "EST_INACTIF", "CODE_APPORTEUR", "RAISON_SOCIALE", "NUM_MANDAT", "NOM", "PRENOM", "ADRESSE1", ' +
  '"ADRESSE2", "CODEPOSTAL", "VILLE", "ADRESSEEMAIL" FROM "APPORTEURS" ORDER BY "CODE_APPORTEUR", "IDAPPORTEURS"';

/**
 * Gestion_Parts_Sociales.Renvoi_Solde_Parts_Sociales (procedures-2.md l. 790-801), même requête que
 * ContextePartsSurBase.soldeParts, regroupée par apporteur pour ne pas l'exécuter une fois par apporteur.
 */
const SQL_SOLDES =
  'SELECT M."IDAPPORTEURS" AS "id", SUM(COALESCE(M."DEBIT", 0) - COALESCE(M."CREDIT", 0)) AS "solde" ' +
  'FROM "PARTS_HISTORIQUE_MVT" M JOIN "PARTS_TYPES" T ON M."IDPARTS_TYPE" = T."IDPARTS_TYPE" ' +
  'WHERE M."CAMPAGNE" <= $1 AND M."IDAPPORTEURS" IS NOT NULL GROUP BY M."IDAPPORTEURS"';

/** rReqapport (fen_parts_export_ag.md l. 345-361). */
const SQL_APPORTS =
  'SELECT "IDAPPORTEURS" AS "id", SUM("POIDSNET") AS "poids", SUM("VOLUMEL") AS "lies", SUM("VOLUMEV") AS "vins" ' +
  'FROM "APPORTS" WHERE "CAMPAGNE" = $1 AND "FLAGAPPORTANNULE" = FALSE AND "IDAPPORT_TYPE" = $2 AND "IDAPPORTEURS" IS NOT NULL ' +
  'GROUP BY "IDAPPORTEURS"';

/**
 * Req_Table_APPORTEURS_CONTACTS (texte de la requête absent de l'espace) : contacts liés par APPORTEURS_CONTACTS ;
 * LIBELLE_FONCTION lu dans CONTACT_FONCTION (déduction : IDCONTACT_FONCTION). Ordre supposé : identifiant de contact
 * (décision du référent technique, à relire par l'atelier métier).
 */
const SQL_CONTACTS =
  'SELECT L."IDAPPORTEURS" AS "idApporteur", C."IDCONTACTS" AS "idContact", C."INVITATIONAG", C."NOM", C."PRENOM", ' +
  'F."LIBELLE" AS "LIBELLE_FONCTION", C."TELEPHONEPORTABLE", C."ADRESSE1", C."ADRESSE2", C."CODEPOSTAL", C."VILLE", C."ADRESSEEMAIL" ' +
  'FROM "APPORTEURS_CONTACTS" L JOIN "CONTACTS" C ON C."IDCONTACTS" = L."IDCONTACTS" ' +
  'LEFT JOIN "CONTACT_FONCTION" F ON F."IDCONTACT_FONCTION" = C."IDCONTACT_FONCTION" ' +
  'WHERE L."IDAPPORTEURS" IS NOT NULL ORDER BY L."IDAPPORTEURS", C."IDCONTACTS"';

/** Lectures sur la base (APPORTEURS, APPORTS, APPORTEURS_CONTACTS, CONTACTS, CONTACT_FONCTION : lecture permise, DEC-04). */
export class LecturesExportAgSurBase extends LecturesExportAgPort {
  async apporteurs(): Promise<ApporteurExport[]> {
    const lignes = await lire<Record<string, unknown>>(SQL_APPORTEURS, [], 'APPORTEURS');
    return lignes.map((l) => ({
      idApporteur: nombre(l.IDAPPORTEURS),
      estInactif: l.EST_INACTIF === true,
      codeApporteur: texte(l.CODE_APPORTEUR),
      raisonSociale: texte(l.RAISON_SOCIALE),
      numMandat: texte(l.NUM_MANDAT),
      nom: texte(l.NOM),
      prenom: texte(l.PRENOM),
      adresse1: texte(l.ADRESSE1),
      adresse2: texte(l.ADRESSE2),
      codePostal: texte(l.CODEPOSTAL),
      ville: texte(l.VILLE),
      adresseEmail: texte(l.ADRESSEEMAIL),
    }));
  }

  async soldesParts(campagne: number): Promise<ReadonlyMap<number, number>> {
    const lignes = await lire<{ id: unknown; solde: unknown }>(SQL_SOLDES, [campagne], 'PARTS_HISTORIQUE_MVT');
    return new Map(lignes.map((l) => [nombre(l.id), nombre(l.solde)]));
  }

  async sommesApports(campagne: number, typeApport: number): Promise<SommeApports[]> {
    const lignes = await lire<{ id: unknown; poids: unknown; lies: unknown; vins: unknown }>(SQL_APPORTS, [campagne, typeApport], 'APPORTS');
    return lignes.map((l) => ({ idApporteur: nombre(l.id), poidsNet: nombre(l.poids), volumeLies: nombre(l.lies), volumeVins: nombre(l.vins) }));
  }

  async contacts(): Promise<ContactApporteur[]> {
    const lignes = await lire<Record<string, unknown>>(SQL_CONTACTS, [], 'APPORTEURS_CONTACTS');
    return lignes.map((l) => ({
      idApporteur: nombre(l.idApporteur),
      idContact: nombre(l.idContact),
      invitationAg: l.INVITATIONAG === true,
      nom: texte(l.NOM),
      prenom: texte(l.PRENOM),
      libelleFonction: texte(l.LIBELLE_FONCTION),
      telephonePortable: texte(l.TELEPHONEPORTABLE),
      adresse1: texte(l.ADRESSE1),
      adresse2: texte(l.ADRESSE2),
      codePostal: texte(l.CODEPOSTAL),
      ville: texte(l.VILLE),
      adresseEmail: texte(l.ADRESSEEMAIL),
    }));
  }
}

/** Contenu de la doublure : apporteurs, apports et contacts (les soldes sont calculés sur les mouvements du dépôt). */
export interface ExportAgEnMemoire {
  apporteurs?: readonly ApporteurExport[];
  apports?: ReadonlyArray<SommeApports & { campagne: number; typeApport: number }>;
  contacts?: readonly ContactApporteur[];
}

/**
 * Doublure : démarrage sans base et tests. Le solde reprend Renvoi_Solde_Parts_Sociales sur les mouvements du dépôt en
 * mémoire (SUM(DEBIT - CREDIT) des mouvements de CAMPAGNE <= campagne) ; les autres lectures rendent le contenu fourni.
 */
export class LecturesExportAgEnMemoire extends LecturesExportAgPort {
  readonly sommesDemandees: Array<{ campagne: number; typeApport: number }> = [];

  constructor(
    private readonly mouvements: PartsHistoriqueMvtRepository,
    private readonly contenu: ExportAgEnMemoire = {},
  ) {
    super();
  }

  async apporteurs(): Promise<ApporteurExport[]> {
    return [...(this.contenu.apporteurs ?? [])];
  }

  async soldesParts(campagne: number): Promise<ReadonlyMap<number, number>> {
    const soldes = new Map<number, number>();
    for (const m of await this.mouvements.findAll()) {
      const id = Number(m.IDAPPORTEURS ?? 0);
      if (id === 0 || Number(m.CAMPAGNE ?? 0) > campagne) continue;
      soldes.set(id, (soldes.get(id) ?? 0) + Number(m.DEBIT ?? 0) - Number(m.CREDIT ?? 0));
    }
    return soldes;
  }

  async sommesApports(campagne: number, typeApport: number): Promise<SommeApports[]> {
    this.sommesDemandees.push({ campagne, typeApport });
    return (this.contenu.apports ?? [])
      .filter((a) => a.campagne === campagne && a.typeApport === typeApport)
      .map(({ idApporteur, poidsNet, volumeLies, volumeVins }) => ({ idApporteur, poidsNet, volumeLies, volumeVins }));
  }

  async contacts(): Promise<ContactApporteur[]> {
    return [...(this.contenu.contacts ?? [])];
  }
}
