import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { PartsHistoriqueMvt } from '../../domain/parts-historique-mvt';
import { PartsHistoriqueMvtService } from '../../application/parts-historique-mvt.service';
import { PartsHistoriqueMvtInputSchema } from '../schemas/parts-historique-mvt.schema';

/** /parts_historique_mvt : mêmes opérations que openapi.json. */
@Controller("parts_historique_mvt")
export class PartsHistoriqueMvtController {
  constructor(private readonly service: PartsHistoriqueMvtService) {}

  @Get()
  list(): Promise<PartsHistoriqueMvt[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<PartsHistoriqueMvt> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<PartsHistoriqueMvt> {
    return this.service.create(parseOrBadRequest(PartsHistoriqueMvtInputSchema, body) as Partial<PartsHistoriqueMvt>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<PartsHistoriqueMvt> {
    return this.service.update(id, parseOrBadRequest(PartsHistoriqueMvtInputSchema, body) as Partial<PartsHistoriqueMvt>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
