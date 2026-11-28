import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { VitiCommunes } from '../../domain/viti-communes';
import { VitiCommunesService } from '../../application/viti-communes.service';
import { VitiCommunesInputSchema } from '../schemas/viti-communes.schema';

/** /viti_communes : mêmes opérations que openapi.json. */
@Controller("viti_communes")
export class VitiCommunesController {
  constructor(private readonly service: VitiCommunesService) {}

  @Get()
  list(): Promise<VitiCommunes[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<VitiCommunes> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<VitiCommunes> {
    return this.service.create(parseOrBadRequest(VitiCommunesInputSchema, body) as Partial<VitiCommunes>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<VitiCommunes> {
    return this.service.update(id, parseOrBadRequest(VitiCommunesInputSchema, body) as Partial<VitiCommunes>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
