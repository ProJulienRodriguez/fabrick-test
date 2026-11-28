import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { PrefacturesEntetes } from '../../domain/prefactures-entetes';
import { PrefacturesEntetesService } from '../../application/prefactures-entetes.service';
import { PrefacturesEntetesInputSchema } from '../schemas/prefactures-entetes.schema';

/** /prefactures_entetes : mêmes opérations que openapi.json. */
@Controller("prefactures_entetes")
export class PrefacturesEntetesController {
  constructor(private readonly service: PrefacturesEntetesService) {}

  @Get()
  list(): Promise<PrefacturesEntetes[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<PrefacturesEntetes> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<PrefacturesEntetes> {
    return this.service.create(parseOrBadRequest(PrefacturesEntetesInputSchema, body) as Partial<PrefacturesEntetes>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<PrefacturesEntetes> {
    return this.service.update(id, parseOrBadRequest(PrefacturesEntetesInputSchema, body) as Partial<PrefacturesEntetes>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
