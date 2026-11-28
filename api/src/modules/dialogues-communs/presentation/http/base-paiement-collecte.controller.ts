import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { BasePaiementCollecte } from '../../domain/base-paiement-collecte';
import { BasePaiementCollecteService } from '../../application/base-paiement-collecte.service';
import { BasePaiementCollecteInputSchema } from '../schemas/base-paiement-collecte.schema';

/** /base_paiement_collecte : mêmes opérations que openapi.json. */
@Controller("base_paiement_collecte")
export class BasePaiementCollecteController {
  constructor(private readonly service: BasePaiementCollecteService) {}

  @Get()
  list(): Promise<BasePaiementCollecte[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<BasePaiementCollecte> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<BasePaiementCollecte> {
    return this.service.create(parseOrBadRequest(BasePaiementCollecteInputSchema, body) as Partial<BasePaiementCollecte>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<BasePaiementCollecte> {
    return this.service.update(id, parseOrBadRequest(BasePaiementCollecteInputSchema, body) as Partial<BasePaiementCollecte>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
