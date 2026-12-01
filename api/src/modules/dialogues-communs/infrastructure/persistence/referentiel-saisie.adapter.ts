import type { QueryResultRow } from 'pg';
import { refusDeLaBase } from '../../../../core/persistence/refus-base';
import { executant } from '../../../../core/persistence/transaction-pg';
import { ReferentielSaisiePort } from '../../application/ports/referentiel-saisie.port';
import type { ValeurDecimale } from '../../domain/rules/decimal';
import type { ProduitDeZone } from '../../domain/rules/saisie-sv8';

async function lire<R extends QueryResultRow>(sql: string, params: unknown[], table: string): Promise<R[]> {
  try {
    return (await executant().query<R>(sql, params)).rows;
  } catch (erreur) {
    throw refusDeLaBase(erreur, 'ecriture', table);
  }
}

/** Lectures sur la base (tables ZONE_VITICOLE, SV8_ZONE_VITICOLE_PRODUIT, FACTURES_ENTETES de database/schema.sql). */
export class ReferentielSaisieSurBase extends ReferentielSaisiePort {
  async libelleZone(idZone: number): Promise<string | undefined> {
    const lignes = await lire<{ LIBELLE: string | null }>('SELECT "LIBELLE" FROM "ZONE_VITICOLE" WHERE "IDZONE_VITICOLE" = $1', [idZone], 'ZONE_VITICOLE');
    return lignes[0]?.LIBELLE ?? undefined;
  }

  async produitsDeZone(idZone: number): Promise<ProduitDeZone[]> {
    const lignes = await lire<{ IDSV8_PRODUIT: string; IDZONE_VITICOLE: string; TAUX: string }>(
      'SELECT "IDSV8_PRODUIT", "IDZONE_VITICOLE", "TAUX" FROM "SV8_ZONE_VITICOLE_PRODUIT" WHERE "IDZONE_VITICOLE" = $1 ORDER BY "IDSV8_PRODUIT"',
      [idZone],
      'SV8_ZONE_VITICOLE_PRODUIT',
    );
    return lignes.map((l) => ({ IDSV8_PRODUIT: Number(l.IDSV8_PRODUIT), IDZONE_VITICOLE: Number(l.IDZONE_VITICOLE), TAUX: l.TAUX }));
  }

  async taux(idZone: number, idProduit: number): Promise<ValeurDecimale | undefined> {
    const lignes = await lire<{ TAUX: string }>(
      'SELECT "TAUX" FROM "SV8_ZONE_VITICOLE_PRODUIT" WHERE "IDZONE_VITICOLE" = $1 AND "IDSV8_PRODUIT" = $2',
      [idZone, idProduit],
      'SV8_ZONE_VITICOLE_PRODUIT',
    );
    return lignes[0]?.TAUX;
  }

  async numerosFacture(idsPrefacture: readonly number[]): Promise<Map<number, string>> {
    if (idsPrefacture.length === 0) return new Map();
    const lignes = await lire<{ IDPREFACTURES_ENTETES: string; NUM_FACTURE: string | null }>(
      'SELECT "IDPREFACTURES_ENTETES", "NUM_FACTURE" FROM "FACTURES_ENTETES" WHERE "IDPREFACTURES_ENTETES" = ANY($1::bigint[])',
      [idsPrefacture],
      'FACTURES_ENTETES',
    );
    return new Map(lignes.map((l) => [Number(l.IDPREFACTURES_ENTETES), l.NUM_FACTURE ?? '']));
  }
}

/** Référentiel en mémoire : démarrage sans base et tests (données fournies à la construction). */
export class ReferentielSaisieEnMemoire extends ReferentielSaisiePort {
  constructor(
    private readonly zones: ReadonlyMap<number, string> = new Map(),
    private readonly produits: readonly ProduitDeZone[] = [],
    private readonly factures: ReadonlyMap<number, string> = new Map(),
  ) {
    super();
  }

  async libelleZone(idZone: number): Promise<string | undefined> {
    return this.zones.get(idZone);
  }

  async produitsDeZone(idZone: number): Promise<ProduitDeZone[]> {
    return this.produits.filter((p) => p.IDZONE_VITICOLE === idZone);
  }

  async taux(idZone: number, idProduit: number): Promise<ValeurDecimale | undefined> {
    return this.produits.find((p) => p.IDZONE_VITICOLE === idZone && p.IDSV8_PRODUIT === idProduit)?.TAUX;
  }

  async numerosFacture(idsPrefacture: readonly number[]): Promise<Map<number, string>> {
    return new Map(idsPrefacture.filter((id) => this.factures.has(id)).map((id) => [id, this.factures.get(id) ?? '']));
  }
}
