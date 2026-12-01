import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put, Query } from '@nestjs/common';
import { estConfirme } from '../../../../core/confirmation';
import { lireLecture, type Page } from '../../../../core/persistence/lecture';
import { parseOrBadRequest } from '../../../../core/validation';
import type { SousEntrepositaires } from '../../domain/sous-entrepositaires';
import { SousEntrepositairesService } from '../../application/sous-entrepositaires.service';
import { SousEntrepositairesInputSchema } from '../schemas/sous-entrepositaires.schema';

/** Propriétés de SOUS_ENTREPOSITAIRES admises comme filtre ou tri de `page`. */
const PROPRIETES = Object.keys(SousEntrepositairesInputSchema.shape);

/** /sous_entrepositaires : opérations d'openapi.json, plus `page` et `:id/supprimer` (CONTRAT.md). */
@Controller("sous_entrepositaires")
export class SousEntrepositairesController {
  constructor(private readonly service: SousEntrepositairesService) {}

  @Get()
  list(): Promise<SousEntrepositaires[]> {
    return this.service.list();
  }

  /** Liste filtrée et paginée (`?IDSITES_DISTILLERIES=1`). */
  @Get('page')
  page(@Query() query: unknown): Promise<Page<SousEntrepositaires>> {
    return this.service.page(lireLecture(query, PROPRIETES));
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<SousEntrepositaires> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<SousEntrepositaires> {
    return this.service.create(parseOrBadRequest(SousEntrepositairesInputSchema, body) as Partial<SousEntrepositaires>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<SousEntrepositaires> {
    return this.service.update(id, parseOrBadRequest(SousEntrepositairesInputSchema, body) as Partial<SousEntrepositaires>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }

  /** Suppression depuis la fiche site ; `?confirme=true` : « Supprimer ce sous entrepositaire ? » acceptée ([APP2-R50]). */
  @Post(':id/supprimer')
  @HttpCode(204)
  supprimer(@Param('id') id: string, @Query() query: unknown): Promise<void> {
    return this.service.supprimer(id, estConfirme(query));
  }
}
