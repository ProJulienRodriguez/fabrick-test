import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { EtatFragrimerApporteurs } from '../../domain/etat-fragrimer-apporteurs';
import { EtatFragrimerApporteursService } from '../../application/etat-fragrimer-apporteurs.service';
import { EtatFragrimerApporteursInputSchema } from '../schemas/etat-fragrimer-apporteurs.schema';

/** /etat_fragrimer_apporteurs : mêmes opérations que openapi.json. */
@Controller("etat_fragrimer_apporteurs")
export class EtatFragrimerApporteursController {
  constructor(private readonly service: EtatFragrimerApporteursService) {}

  @Get()
  list(): Promise<EtatFragrimerApporteurs[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<EtatFragrimerApporteurs> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<EtatFragrimerApporteurs> {
    return this.service.create(parseOrBadRequest(EtatFragrimerApporteursInputSchema, body) as Partial<EtatFragrimerApporteurs>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<EtatFragrimerApporteurs> {
    return this.service.update(id, parseOrBadRequest(EtatFragrimerApporteursInputSchema, body) as Partial<EtatFragrimerApporteurs>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
