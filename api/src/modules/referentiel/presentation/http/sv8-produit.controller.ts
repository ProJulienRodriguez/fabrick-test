import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { Sv8Produit } from '../../domain/sv8-produit';
import { Sv8ProduitService } from '../../application/sv8-produit.service';
import { Sv8ProduitInputSchema } from '../schemas/sv8-produit.schema';

/** /sv8_produit : mêmes opérations que openapi.json. */
@Controller("sv8_produit")
export class Sv8ProduitController {
  constructor(private readonly service: Sv8ProduitService) {}

  @Get()
  list(): Promise<Sv8Produit[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<Sv8Produit> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<Sv8Produit> {
    return this.service.create(parseOrBadRequest(Sv8ProduitInputSchema, body) as Partial<Sv8Produit>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<Sv8Produit> {
    return this.service.update(id, parseOrBadRequest(Sv8ProduitInputSchema, body) as Partial<Sv8Produit>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
