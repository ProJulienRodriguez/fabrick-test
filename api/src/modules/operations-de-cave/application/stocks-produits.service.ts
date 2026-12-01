import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { StocksProduits } from '../domain/stocks-produits';
import { StocksProduitsRepository } from './ports/stocks-produits.repository';

/**
 * Cas d'usage de la ressource STOCKS_PRODUITS. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 *
 * Règles d'origine relevées sur les écrans :
 * - les mouvements de stock (Genere_Mouvement_Stock) d'une opération validée ou supprimée sont écrits par
 *   MouvementsStockService (validation : hypothèse (c) du référent, voir domain/rules/mouvements-validation.ts) ;
 * - [COM-R108] Recalcule_Stocks appelé en silence par la suppression d'un inventaire : traduit par
 *   MouvementsStockService.recalculer (voir supprimer-operation.service.ts, lecture Req_Stock_AU selon DECISIONS.md) ;
 * - [COM-R232] Recalcul des stocks à la demande (Menu_Recalcul_Stocks, Recalcule_Stocks non silencieux) :
 *   RecalculerStocksService (POST /api/stocks_produits/recalculer), STOCKS_PRODUITS appartenant à ce lot (DEC-32) ;
 * - « Appliquer les correctifs » (Ecran Principal) : hors périmètre (DECISIONS.md, DEC-25, DEC-14).
 */
@Injectable()
export class StocksProduitsService {
  constructor(private readonly repository: StocksProduitsRepository) {}

  list(): Promise<StocksProduits[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<StocksProduits> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `STOCKS_PRODUITS ${id} introuvable`);
    return row;
  }

  create(input: Partial<StocksProduits>): Promise<StocksProduits> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<StocksProduits>): Promise<StocksProduits> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `STOCKS_PRODUITS ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `STOCKS_PRODUITS ${id} introuvable`);
  }
}
