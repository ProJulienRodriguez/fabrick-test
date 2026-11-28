import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { FamillesProduitsPaiement } from '../../domain/familles-produits-paiement';
import { FamillesProduitsPaiementService } from '../../application/familles-produits-paiement.service';
import { FamillesProduitsPaiementInputSchema } from '../schemas/familles-produits-paiement.schema';

/** /familles_produits_paiement : mêmes opérations que openapi.json. */
@Controller("familles_produits_paiement")
export class FamillesProduitsPaiementController {
  constructor(private readonly service: FamillesProduitsPaiementService) {}

  @Get()
  list(): Promise<FamillesProduitsPaiement[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<FamillesProduitsPaiement> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<FamillesProduitsPaiement> {
    return this.service.create(parseOrBadRequest(FamillesProduitsPaiementInputSchema, body) as Partial<FamillesProduitsPaiement>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<FamillesProduitsPaiement> {
    return this.service.update(id, parseOrBadRequest(FamillesProduitsPaiementInputSchema, body) as Partial<FamillesProduitsPaiement>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
