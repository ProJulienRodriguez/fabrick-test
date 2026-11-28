import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { VitiServices } from '../../domain/viti-services';
import { VitiServicesService } from '../../application/viti-services.service';
import { VitiServicesInputSchema } from '../schemas/viti-services.schema';

/** /viti_services : mêmes opérations que openapi.json. */
@Controller("viti_services")
export class VitiServicesController {
  constructor(private readonly service: VitiServicesService) {}

  @Get()
  list(): Promise<VitiServices[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<VitiServices> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<VitiServices> {
    return this.service.create(parseOrBadRequest(VitiServicesInputSchema, body) as Partial<VitiServices>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<VitiServices> {
    return this.service.update(id, parseOrBadRequest(VitiServicesInputSchema, body) as Partial<VitiServices>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
