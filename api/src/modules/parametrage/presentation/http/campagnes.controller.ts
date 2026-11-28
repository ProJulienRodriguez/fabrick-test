import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { Campagnes } from '../../domain/campagnes';
import { CampagnesService } from '../../application/campagnes.service';
import { CampagnesInputSchema } from '../schemas/campagnes.schema';

/** /campagnes : mêmes opérations que openapi.json. */
@Controller("campagnes")
export class CampagnesController {
  constructor(private readonly service: CampagnesService) {}

  @Get()
  list(): Promise<Campagnes[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<Campagnes> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<Campagnes> {
    return this.service.create(parseOrBadRequest(CampagnesInputSchema, body) as Partial<Campagnes>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<Campagnes> {
    return this.service.update(id, parseOrBadRequest(CampagnesInputSchema, body) as Partial<Campagnes>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
