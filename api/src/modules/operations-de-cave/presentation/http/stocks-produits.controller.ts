import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { StocksProduits } from '../../domain/stocks-produits';
import { StocksProduitsService } from '../../application/stocks-produits.service';
import { StocksProduitsInputSchema } from '../schemas/stocks-produits.schema';

/** /stocks_produits : mêmes opérations que openapi.json. */
@Controller("stocks_produits")
export class StocksProduitsController {
  constructor(private readonly service: StocksProduitsService) {}

  @Get()
  list(): Promise<StocksProduits[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<StocksProduits> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<StocksProduits> {
    return this.service.create(parseOrBadRequest(StocksProduitsInputSchema, body) as Partial<StocksProduits>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<StocksProduits> {
    return this.service.update(id, parseOrBadRequest(StocksProduitsInputSchema, body) as Partial<StocksProduits>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
