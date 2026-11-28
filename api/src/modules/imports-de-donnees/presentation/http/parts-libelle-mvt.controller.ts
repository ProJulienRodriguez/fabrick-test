import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { PartsLibelleMvt } from '../../domain/parts-libelle-mvt';
import { PartsLibelleMvtService } from '../../application/parts-libelle-mvt.service';
import { PartsLibelleMvtInputSchema } from '../schemas/parts-libelle-mvt.schema';

/** /parts_libelle_mvt : mêmes opérations que openapi.json. */
@Controller("parts_libelle_mvt")
export class PartsLibelleMvtController {
  constructor(private readonly service: PartsLibelleMvtService) {}

  @Get()
  list(): Promise<PartsLibelleMvt[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<PartsLibelleMvt> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<PartsLibelleMvt> {
    return this.service.create(parseOrBadRequest(PartsLibelleMvtInputSchema, body) as Partial<PartsLibelleMvt>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<PartsLibelleMvt> {
    return this.service.update(id, parseOrBadRequest(PartsLibelleMvtInputSchema, body) as Partial<PartsLibelleMvt>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
