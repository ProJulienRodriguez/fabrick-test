import type { OperationsEntetesRepository } from '../../application/ports/operations-entetes.repository';
import type { OperationsLignesRepository } from '../../application/ports/operations-lignes.repository';
import { StockAuPort } from '../../application/ports/stock-au.port';
import type { OperationsLignes } from '../../domain/operations-lignes';
import { stockAu, type FiltresStockAu, type LigneStockAu } from '../../domain/rules/recalcul-stocks';

const texte = (v: unknown): string => (v === null || v === undefined ? '' : String(v));

/**
 * Req_Stock_AU lue sur OPERATIONS_ENTETES et OPERATIONS_LIGNES, par les dépôts du module : PostgreSQL si DATABASE_URL
 * est défini (dans la transaction en cours : l'inventaire supprimé n'est plus vu), en mémoire sinon. Le calcul est
 * la lecture déduite de domain/rules/recalcul-stocks.ts (hypothèse du référent, SQL des .WDR absent).
 */
export class StockAuSurOperations extends StockAuPort {
  constructor(
    private readonly entetes: OperationsEntetesRepository,
    private readonly lignes: OperationsLignesRepository,
  ) {
    super();
  }

  async lire(dateHeure: string | undefined, filtres?: FiltresStockAu): Promise<LigneStockAu[]> {
    const parEntete = new Map<string, OperationsLignes[]>();
    for (const ligne of await this.lignes.findAll()) {
      const cle = texte(ligne.IDOPERATIONS_ENTETES);
      parEntete.set(cle, [...(parEntete.get(cle) ?? []), ligne]);
    }
    const operations = (await this.entetes.findAll()).map((e) => ({ ...e, lignes: parEntete.get(texte(e.IDOPERATIONS_ENTETES)) ?? [] }));
    return stockAu(operations, dateHeure, filtres);
  }
}

/** Doublure des tests : lignes de Req_Stock_AU fournies ; chaque date demandée est retenue. */
export class StockAuEnMemoire extends StockAuPort {
  readonly dates: Array<string | undefined> = [];

  constructor(private readonly resultat: LigneStockAu[] = []) {
    super();
  }

  async lire(dateHeure: string | undefined): Promise<LigneStockAu[]> {
    this.dates.push(dateHeure);
    return this.resultat;
  }
}
