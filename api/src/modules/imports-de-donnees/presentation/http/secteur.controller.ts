import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { Secteur } from '../../domain/secteur';
import { SecteurService } from '../../application/secteur.service';
import { SecteurInputSchema } from '../schemas/secteur.schema';

/** /secteur : mêmes opérations que openapi.json. */
@Controller("secteur")
export class SecteurController {
  constructor(private readonly service: SecteurService) {}

  @Get()
  list(): Promise<Secteur[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<Secteur> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<Secteur> {
    return this.service.create(parseOrBadRequest(SecteurInputSchema, body) as Partial<Secteur>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<Secteur> {
    return this.service.update(id, parseOrBadRequest(SecteurInputSchema, body) as Partial<Secteur>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
