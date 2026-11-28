import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { PrefacturesLignes } from '../../domain/prefactures-lignes';
import { PrefacturesLignesService } from '../../application/prefactures-lignes.service';
import { PrefacturesLignesInputSchema } from '../schemas/prefactures-lignes.schema';

/** /prefactures_lignes : mêmes opérations que openapi.json. */
@Controller("prefactures_lignes")
export class PrefacturesLignesController {
  constructor(private readonly service: PrefacturesLignesService) {}

  @Get()
  list(): Promise<PrefacturesLignes[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<PrefacturesLignes> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<PrefacturesLignes> {
    return this.service.create(parseOrBadRequest(PrefacturesLignesInputSchema, body) as Partial<PrefacturesLignes>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<PrefacturesLignes> {
    return this.service.update(id, parseOrBadRequest(PrefacturesLignesInputSchema, body) as Partial<PrefacturesLignes>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
