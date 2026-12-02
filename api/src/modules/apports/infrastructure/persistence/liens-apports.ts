import { refusDeLaBase } from '../../../../core/persistence/refus-base';
import { executant } from '../../../../core/persistence/transaction-pg';
import { LiensApportsPort } from '../../application/ports/liens-apports.port';

const entiers = (ids: readonly string[]): string[] => ids.filter((id) => /^\d+$/.test(id));

/** Lecture sur la base : FACTURES_ENTETES et APPORT_TRANSFERT_REPARTITION (database/schema.sql). */
export class LiensApportsSurBase extends LiensApportsPort {
  async prefacturesFacturees(idsPrefactures: readonly string[]): Promise<Set<string>> {
    return this.lire('SELECT DISTINCT "IDPREFACTURES_ENTETES"::text AS id FROM "FACTURES_ENTETES" WHERE "IDPREFACTURES_ENTETES" = ANY($1::bigint[])', idsPrefactures);
  }

  async apportsEnTransfert(idsApports: readonly string[]): Promise<Set<string>> {
    return this.lire('SELECT DISTINCT "IDAPPORTS"::text AS id FROM "APPORT_TRANSFERT_REPARTITION" WHERE "IDAPPORTS" = ANY($1::bigint[])', idsApports);
  }

  private async lire(sql: string, ids: readonly string[]): Promise<Set<string>> {
    const valeurs = entiers(ids);
    if (valeurs.length === 0) return new Set();
    try {
      const resultat = await executant().query<{ id: string }>(sql, [valeurs]);
      return new Set(resultat.rows.map((ligne) => ligne.id));
    } catch (erreur) {
      throw refusDeLaBase(erreur);
    }
  }
}

/** Doublure en mémoire : préfactures facturées et apports affectés aux transferts fournis à la construction. */
export class LiensApportsEnMemoire extends LiensApportsPort {
  constructor(
    private readonly facturees: readonly string[] = [],
    private readonly enTransfert: readonly string[] = [],
  ) {
    super();
  }

  async prefacturesFacturees(idsPrefactures: readonly string[]): Promise<Set<string>> {
    return new Set(idsPrefactures.filter((id) => this.facturees.includes(id)));
  }

  async apportsEnTransfert(idsApports: readonly string[]): Promise<Set<string>> {
    return new Set(idsApports.filter((id) => this.enTransfert.includes(id)));
  }
}
