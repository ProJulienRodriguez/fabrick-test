import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { Transporteurs } from '../../domain/transporteurs';
import { TransporteursService } from '../../application/transporteurs.service';
import { TransporteursInputSchema } from '../schemas/transporteurs.schema';

/** /transporteurs : mêmes opérations que openapi.json. */
@Controller("transporteurs")
export class TransporteursController {
  constructor(private readonly service: TransporteursService) {}

  @Get()
  list(): Promise<Transporteurs[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<Transporteurs> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<Transporteurs> {
    return this.service.create(parseOrBadRequest(TransporteursInputSchema, body) as Partial<Transporteurs>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<Transporteurs> {
    return this.service.update(id, parseOrBadRequest(TransporteursInputSchema, body) as Partial<Transporteurs>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
