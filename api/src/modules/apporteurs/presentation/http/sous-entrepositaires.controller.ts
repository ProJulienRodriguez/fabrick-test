import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { SousEntrepositaires } from '../../domain/sous-entrepositaires';
import { SousEntrepositairesService } from '../../application/sous-entrepositaires.service';
import { SousEntrepositairesInputSchema } from '../schemas/sous-entrepositaires.schema';

/** /sous_entrepositaires : mêmes opérations que openapi.json. */
@Controller("sous_entrepositaires")
export class SousEntrepositairesController {
  constructor(private readonly service: SousEntrepositairesService) {}

  @Get()
  list(): Promise<SousEntrepositaires[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<SousEntrepositaires> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<SousEntrepositaires> {
    return this.service.create(parseOrBadRequest(SousEntrepositairesInputSchema, body) as Partial<SousEntrepositaires>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<SousEntrepositaires> {
    return this.service.update(id, parseOrBadRequest(SousEntrepositairesInputSchema, body) as Partial<SousEntrepositaires>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
