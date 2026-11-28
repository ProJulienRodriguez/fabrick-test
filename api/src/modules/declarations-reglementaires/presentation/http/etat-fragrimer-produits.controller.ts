import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { EtatFragrimerProduits } from '../../domain/etat-fragrimer-produits';
import { EtatFragrimerProduitsService } from '../../application/etat-fragrimer-produits.service';
import { EtatFragrimerProduitsInputSchema } from '../schemas/etat-fragrimer-produits.schema';

/** /etat_fragrimer_produits : mêmes opérations que openapi.json. */
@Controller("etat_fragrimer_produits")
export class EtatFragrimerProduitsController {
  constructor(private readonly service: EtatFragrimerProduitsService) {}

  @Get()
  list(): Promise<EtatFragrimerProduits[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<EtatFragrimerProduits> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<EtatFragrimerProduits> {
    return this.service.create(parseOrBadRequest(EtatFragrimerProduitsInputSchema, body) as Partial<EtatFragrimerProduits>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<EtatFragrimerProduits> {
    return this.service.update(id, parseOrBadRequest(EtatFragrimerProduitsInputSchema, body) as Partial<EtatFragrimerProduits>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
