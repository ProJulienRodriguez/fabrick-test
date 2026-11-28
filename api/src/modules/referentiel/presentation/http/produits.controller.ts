import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { Produits } from '../../domain/produits';
import { ProduitsService } from '../../application/produits.service';
import { ProduitsInputSchema } from '../schemas/produits.schema';

/** /produits : mêmes opérations que openapi.json. */
@Controller("produits")
export class ProduitsController {
  constructor(private readonly service: ProduitsService) {}

  @Get()
  list(): Promise<Produits[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<Produits> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<Produits> {
    return this.service.create(parseOrBadRequest(ProduitsInputSchema, body) as Partial<Produits>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<Produits> {
    return this.service.update(id, parseOrBadRequest(ProduitsInputSchema, body) as Partial<Produits>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
