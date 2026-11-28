import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { FamillesProduitsDouanes } from '../../domain/familles-produits-douanes';
import { FamillesProduitsDouanesService } from '../../application/familles-produits-douanes.service';
import { FamillesProduitsDouanesInputSchema } from '../schemas/familles-produits-douanes.schema';

/** /familles_produits_douanes : mêmes opérations que openapi.json. */
@Controller("familles_produits_douanes")
export class FamillesProduitsDouanesController {
  constructor(private readonly service: FamillesProduitsDouanesService) {}

  @Get()
  list(): Promise<FamillesProduitsDouanes[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<FamillesProduitsDouanes> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<FamillesProduitsDouanes> {
    return this.service.create(parseOrBadRequest(FamillesProduitsDouanesInputSchema, body) as Partial<FamillesProduitsDouanes>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<FamillesProduitsDouanes> {
    return this.service.update(id, parseOrBadRequest(FamillesProduitsDouanesInputSchema, body) as Partial<FamillesProduitsDouanes>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
