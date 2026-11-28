import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { VitiRecettesDouanes } from '../../domain/viti-recettes-douanes';
import { VitiRecettesDouanesService } from '../../application/viti-recettes-douanes.service';
import { VitiRecettesDouanesInputSchema } from '../schemas/viti-recettes-douanes.schema';

/** /viti_recettes_douanes : mêmes opérations que openapi.json. */
@Controller("viti_recettes_douanes")
export class VitiRecettesDouanesController {
  constructor(private readonly service: VitiRecettesDouanesService) {}

  @Get()
  list(): Promise<VitiRecettesDouanes[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<VitiRecettesDouanes> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<VitiRecettesDouanes> {
    return this.service.create(parseOrBadRequest(VitiRecettesDouanesInputSchema, body) as Partial<VitiRecettesDouanes>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<VitiRecettesDouanes> {
    return this.service.update(id, parseOrBadRequest(VitiRecettesDouanesInputSchema, body) as Partial<VitiRecettesDouanes>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
