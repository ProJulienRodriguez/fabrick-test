import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { EtatFragrimerEntete } from '../../domain/etat-fragrimer-entete';
import { EtatFragrimerEnteteService } from '../../application/etat-fragrimer-entete.service';
import { EtatFragrimerEnteteInputSchema } from '../schemas/etat-fragrimer-entete.schema';

/** /etat_fragrimer_entete : opérations d'openapi.json, plus les cas d'usage `creer` et `:id/modifier` (CONTRAT.md). */
@Controller("etat_fragrimer_entete")
export class EtatFragrimerEnteteController {
  constructor(private readonly service: EtatFragrimerEnteteService) {}

  @Get()
  list(): Promise<EtatFragrimerEntete[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<EtatFragrimerEntete> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<EtatFragrimerEntete> {
    return this.service.create(parseOrBadRequest(EtatFragrimerEnteteInputSchema, body) as Partial<EtatFragrimerEntete>);
  }

  /** « Nouveau » puis « OK (F5) » de la fiche : règles de création (CONTRAT.md). */
  @Post('creer')
  creer(@Body() body: unknown): Promise<EtatFragrimerEntete> {
    return this.service.creer(parseOrBadRequest(EtatFragrimerEnteteInputSchema, body) as Partial<EtatFragrimerEntete>);
  }

  /** « Modifier » puis « OK (F5) » de la fiche : règles de modification (CONTRAT.md). */
  @Post(':id/modifier')
  @HttpCode(200)
  modifier(@Param('id') id: string, @Body() body: unknown): Promise<EtatFragrimerEntete> {
    return this.service.modifier(id, parseOrBadRequest(EtatFragrimerEnteteInputSchema, body) as Partial<EtatFragrimerEntete>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<EtatFragrimerEntete> {
    return this.service.update(id, parseOrBadRequest(EtatFragrimerEnteteInputSchema, body) as Partial<EtatFragrimerEntete>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
