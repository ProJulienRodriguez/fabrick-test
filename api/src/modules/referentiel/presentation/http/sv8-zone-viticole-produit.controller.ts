import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { Sv8ZoneViticoleProduit } from '../../domain/sv8-zone-viticole-produit';
import { Sv8ZoneViticoleProduitService } from '../../application/sv8-zone-viticole-produit.service';
import { Sv8ZoneViticoleProduitInputSchema } from '../schemas/sv8-zone-viticole-produit.schema';

/** /sv8_zone_viticole_produit : mêmes opérations que openapi.json. */
@Controller("sv8_zone_viticole_produit")
export class Sv8ZoneViticoleProduitController {
  constructor(private readonly service: Sv8ZoneViticoleProduitService) {}

  @Get()
  list(): Promise<Sv8ZoneViticoleProduit[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<Sv8ZoneViticoleProduit> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<Sv8ZoneViticoleProduit> {
    return this.service.create(parseOrBadRequest(Sv8ZoneViticoleProduitInputSchema, body) as Partial<Sv8ZoneViticoleProduit>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<Sv8ZoneViticoleProduit> {
    return this.service.update(id, parseOrBadRequest(Sv8ZoneViticoleProduitInputSchema, body) as Partial<Sv8ZoneViticoleProduit>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
