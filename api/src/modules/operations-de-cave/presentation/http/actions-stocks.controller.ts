import { Body, Controller, HttpCode, Post } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import { RecalculerStocksService } from '../../application/recalculer-stocks.service';
import { DemandeRecalculSchema } from '../schemas/actions-operations.schema';

/** Actions sur STOCKS_PRODUITS (CONTRAT.md du module). */
@Controller('stocks_produits')
export class ActionsStocksController {
  constructor(private readonly recalcul: RecalculerStocksService) {}

  /** Recalcul des stocks (Menu_Recalcul_Stocks → Recalcule_Stocks non silencieux). */
  @Post('recalculer')
  @HttpCode(200)
  recalculer(@Body() body: unknown): Promise<{ message: string }> {
    return this.recalcul.recalculer(parseOrBadRequest(DemandeRecalculSchema, body ?? {}));
  }
}
