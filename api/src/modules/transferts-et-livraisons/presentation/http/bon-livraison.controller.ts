import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { BonLivraison } from '../../domain/bon-livraison';
import { BonLivraisonService } from '../../application/bon-livraison.service';
import { BonLivraisonInputSchema } from '../schemas/bon-livraison.schema';

/** /bon_livraison : mêmes opérations que openapi.json. */
@Controller("bon_livraison")
export class BonLivraisonController {
  constructor(private readonly service: BonLivraisonService) {}

  @Get()
  list(): Promise<BonLivraison[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<BonLivraison> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<BonLivraison> {
    return this.service.create(parseOrBadRequest(BonLivraisonInputSchema, body) as Partial<BonLivraison>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<BonLivraison> {
    return this.service.update(id, parseOrBadRequest(BonLivraisonInputSchema, body) as Partial<BonLivraison>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
