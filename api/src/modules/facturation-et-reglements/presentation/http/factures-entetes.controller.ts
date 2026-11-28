import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { FacturesEntetes } from '../../domain/factures-entetes';
import { FacturesEntetesService } from '../../application/factures-entetes.service';
import { FacturesEntetesInputSchema } from '../schemas/factures-entetes.schema';

/** /factures_entetes : mêmes opérations que openapi.json. */
@Controller("factures_entetes")
export class FacturesEntetesController {
  constructor(private readonly service: FacturesEntetesService) {}

  @Get()
  list(): Promise<FacturesEntetes[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<FacturesEntetes> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<FacturesEntetes> {
    return this.service.create(parseOrBadRequest(FacturesEntetesInputSchema, body) as Partial<FacturesEntetes>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<FacturesEntetes> {
    return this.service.update(id, parseOrBadRequest(FacturesEntetesInputSchema, body) as Partial<FacturesEntetes>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
