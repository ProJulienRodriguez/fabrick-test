import { refusDeLaBase } from '../../../../core/persistence/refus-base';
import { executant } from '../../../../core/persistence/transaction-pg';
import { ReferentielsLusPort } from '../../application/ports/referentiels-lus.port';

/**
 * Lecture sur la base (DEC-04). Provisoire : à remplacer par la surface public/ du module propriétaire de
 * SITES_DISTILLERIES et d'APPORT_TYPE quand elle existera.
 */
export class ReferentielsLusSurBase extends ReferentielsLusPort {
  async recetteDouaneDuSite(idSite: number): Promise<number | undefined> {
    try {
      const resultat = await executant().query<{ IDVITI_RECETTES_DOUANES: number | string | null }>(
        'SELECT "IDVITI_RECETTES_DOUANES" FROM "SITES_DISTILLERIES" WHERE "IDSITES_DISTILLERIES" = $1 LIMIT 1',
        [idSite],
      );
      const ligne = resultat.rows[0];
      if (!ligne) return undefined;
      return ligne.IDVITI_RECETTES_DOUANES === null ? 0 : Number(ligne.IDVITI_RECETTES_DOUANES);
    } catch (erreur) {
      throw refusDeLaBase(erreur);
    }
  }

  async typeApportExiste(idTypeApport: number): Promise<boolean> {
    try {
      const resultat = await executant().query('SELECT 1 FROM "APPORT_TYPE" WHERE "IDAPPORT_TYPE" = $1 LIMIT 1', [idTypeApport]);
      return (resultat.rowCount ?? 0) > 0;
    } catch (erreur) {
      throw refusDeLaBase(erreur);
    }
  }
}

/** Doublure en mémoire : sites (identifiant → recette douane) et types d'apport connus ; vide sans base. */
export class ReferentielsLusEnMemoire extends ReferentielsLusPort {
  private readonly sites: Map<number, number>;
  private readonly typesApport: Set<number>;

  constructor(sites: ReadonlyArray<[idSite: number, idRecetteDouane: number]> = [], typesApport: readonly number[] = []) {
    super();
    this.sites = new Map(sites);
    this.typesApport = new Set(typesApport);
  }

  async recetteDouaneDuSite(idSite: number): Promise<number | undefined> {
    return this.sites.get(idSite);
  }

  async typeApportExiste(idTypeApport: number): Promise<boolean> {
    return this.typesApport.has(idTypeApport);
  }
}
