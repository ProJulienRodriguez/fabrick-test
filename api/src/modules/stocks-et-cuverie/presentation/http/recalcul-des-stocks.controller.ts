import { Body, Controller, Get, HttpCode, Post } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { Inventaire } from '../../domain/inventaire';
import { type PointDeDepartRecalcul, RecalculDesStocksService } from '../../application/recalcul-des-stocks.service';
import { DemandeRecalculDesStocksSchema } from '../schemas/recalcul-des-stocks.schema';

/** /recalcul_stocks : dialogue « Recalcul des stocks » (Recalcul des stocks), décrit dans CONTRAT.md. */
@Controller('recalcul_stocks')
export class RecalculDesStocksController {
  constructor(private readonly service: RecalculDesStocksService) {}

  @Get('inventaires')
  inventaires(): Promise<Inventaire[]> {
    return this.service.inventairesProposes();
  }

  @Post('valider')
  @HttpCode(200)
  valider(@Body() body: unknown): Promise<PointDeDepartRecalcul> {
    const demande = parseOrBadRequest(DemandeRecalculDesStocksSchema, body);
    return this.service.valider({
      periode: demande.periode,
      ...(demande.idInventaire === undefined ? {} : { idInventaire: demande.idInventaire }),
      confirme: demande.confirme === true,
    });
  }
}
