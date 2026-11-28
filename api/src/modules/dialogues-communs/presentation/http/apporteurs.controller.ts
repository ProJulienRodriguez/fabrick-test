import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { Apporteurs } from '../../domain/apporteurs';
import { ApporteursService } from '../../application/apporteurs.service';
import { ApporteursInputSchema } from '../schemas/apporteurs.schema';

/** /apporteurs : mêmes opérations que openapi.json. */
@Controller("apporteurs")
export class ApporteursController {
  constructor(private readonly service: ApporteursService) {}

  @Get()
  list(): Promise<Apporteurs[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<Apporteurs> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<Apporteurs> {
    return this.service.create(parseOrBadRequest(ApporteursInputSchema, body) as Partial<Apporteurs>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<Apporteurs> {
    return this.service.update(id, parseOrBadRequest(ApporteursInputSchema, body) as Partial<Apporteurs>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
