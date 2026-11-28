import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { EtatFragrimerApports } from '../../domain/etat-fragrimer-apports';
import { EtatFragrimerApportsService } from '../../application/etat-fragrimer-apports.service';
import { EtatFragrimerApportsInputSchema } from '../schemas/etat-fragrimer-apports.schema';

/** /etat_fragrimer_apports : mêmes opérations que openapi.json. */
@Controller("etat_fragrimer_apports")
export class EtatFragrimerApportsController {
  constructor(private readonly service: EtatFragrimerApportsService) {}

  @Get()
  list(): Promise<EtatFragrimerApports[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<EtatFragrimerApports> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<EtatFragrimerApports> {
    return this.service.create(parseOrBadRequest(EtatFragrimerApportsInputSchema, body) as Partial<EtatFragrimerApports>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<EtatFragrimerApports> {
    return this.service.update(id, parseOrBadRequest(EtatFragrimerApportsInputSchema, body) as Partial<EtatFragrimerApports>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
