import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { ProduitsDouanes } from '../../domain/produits-douanes';
import { ProduitsDouanesService } from '../../application/produits-douanes.service';
import { ProduitsDouanesInputSchema } from '../schemas/produits-douanes.schema';

/** /produits_douanes : mêmes opérations que openapi.json. */
@Controller("produits_douanes")
export class ProduitsDouanesController {
  constructor(private readonly service: ProduitsDouanesService) {}

  @Get()
  list(): Promise<ProduitsDouanes[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<ProduitsDouanes> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<ProduitsDouanes> {
    return this.service.create(parseOrBadRequest(ProduitsDouanesInputSchema, body) as Partial<ProduitsDouanes>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<ProduitsDouanes> {
    return this.service.update(id, parseOrBadRequest(ProduitsDouanesInputSchema, body) as Partial<ProduitsDouanes>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
