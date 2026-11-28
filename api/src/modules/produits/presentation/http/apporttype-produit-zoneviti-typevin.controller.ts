import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { ApporttypeProduitZonevitiTypevin } from '../../domain/apporttype-produit-zoneviti-typevin';
import { ApporttypeProduitZonevitiTypevinService } from '../../application/apporttype-produit-zoneviti-typevin.service';
import { ApporttypeProduitZonevitiTypevinInputSchema } from '../schemas/apporttype-produit-zoneviti-typevin.schema';

/** /apporttype_produit_zoneviti_typevin : mêmes opérations que openapi.json. */
@Controller("apporttype_produit_zoneviti_typevin")
export class ApporttypeProduitZonevitiTypevinController {
  constructor(private readonly service: ApporttypeProduitZonevitiTypevinService) {}

  @Get()
  list(): Promise<ApporttypeProduitZonevitiTypevin[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<ApporttypeProduitZonevitiTypevin> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<ApporttypeProduitZonevitiTypevin> {
    return this.service.create(parseOrBadRequest(ApporttypeProduitZonevitiTypevinInputSchema, body) as Partial<ApporttypeProduitZonevitiTypevin>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<ApporttypeProduitZonevitiTypevin> {
    return this.service.update(id, parseOrBadRequest(ApporttypeProduitZonevitiTypevinInputSchema, body) as Partial<ApporttypeProduitZonevitiTypevin>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
