import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { ExportsComptables } from '../../domain/exports-comptables';
import { ExportsComptablesService } from '../../application/exports-comptables.service';
import { ExportsComptablesInputSchema } from '../schemas/exports-comptables.schema';

/** /exports_comptables : mêmes opérations que openapi.json. */
@Controller("exports_comptables")
export class ExportsComptablesController {
  constructor(private readonly service: ExportsComptablesService) {}

  @Get()
  list(): Promise<ExportsComptables[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<ExportsComptables> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<ExportsComptables> {
    return this.service.create(parseOrBadRequest(ExportsComptablesInputSchema, body) as Partial<ExportsComptables>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<ExportsComptables> {
    return this.service.update(id, parseOrBadRequest(ExportsComptablesInputSchema, body) as Partial<ExportsComptables>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
