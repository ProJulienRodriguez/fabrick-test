import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { FamillesProduits } from '../../domain/familles-produits';
import { FamillesProduitsService } from '../../application/familles-produits.service';
import { FamillesProduitsInputSchema } from '../schemas/familles-produits.schema';

/** /familles_produits : mêmes opérations que openapi.json. */
@Controller("familles_produits")
export class FamillesProduitsController {
  constructor(private readonly service: FamillesProduitsService) {}

  @Get()
  list(): Promise<FamillesProduits[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<FamillesProduits> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<FamillesProduits> {
    return this.service.create(parseOrBadRequest(FamillesProduitsInputSchema, body) as Partial<FamillesProduits>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<FamillesProduits> {
    return this.service.update(id, parseOrBadRequest(FamillesProduitsInputSchema, body) as Partial<FamillesProduits>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
