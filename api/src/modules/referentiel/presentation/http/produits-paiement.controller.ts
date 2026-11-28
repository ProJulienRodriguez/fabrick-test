import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { ProduitsPaiement } from '../../domain/produits-paiement';
import { ProduitsPaiementService } from '../../application/produits-paiement.service';
import { ProduitsPaiementInputSchema } from '../schemas/produits-paiement.schema';

/** /produits_paiement : mêmes opérations que openapi.json. */
@Controller("produits_paiement")
export class ProduitsPaiementController {
  constructor(private readonly service: ProduitsPaiementService) {}

  @Get()
  list(): Promise<ProduitsPaiement[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<ProduitsPaiement> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<ProduitsPaiement> {
    return this.service.create(parseOrBadRequest(ProduitsPaiementInputSchema, body) as Partial<ProduitsPaiement>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<ProduitsPaiement> {
    return this.service.update(id, parseOrBadRequest(ProduitsPaiementInputSchema, body) as Partial<ProduitsPaiement>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
