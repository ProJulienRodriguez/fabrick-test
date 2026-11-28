import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { Contrat } from '../../domain/contrat';
import { ContratService } from '../../application/contrat.service';
import { ContratInputSchema } from '../schemas/contrat.schema';

/** /contrat : mêmes opérations que openapi.json. */
@Controller("contrat")
export class ContratController {
  constructor(private readonly service: ContratService) {}

  @Get()
  list(): Promise<Contrat[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<Contrat> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<Contrat> {
    return this.service.create(parseOrBadRequest(ContratInputSchema, body) as Partial<Contrat>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<Contrat> {
    return this.service.update(id, parseOrBadRequest(ContratInputSchema, body) as Partial<Contrat>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
