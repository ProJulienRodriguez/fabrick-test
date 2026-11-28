import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { GestionGroupesUtilisateurs } from '../../domain/gestion-groupes-utilisateurs';
import { GestionGroupesUtilisateursService } from '../../application/gestion-groupes-utilisateurs.service';
import { GestionGroupesUtilisateursInputSchema } from '../schemas/gestion-groupes-utilisateurs.schema';

/** /gestion_groupes_utilisateurs : mêmes opérations que openapi.json. */
@Controller("gestion_groupes_utilisateurs")
export class GestionGroupesUtilisateursController {
  constructor(private readonly service: GestionGroupesUtilisateursService) {}

  @Get()
  list(): Promise<GestionGroupesUtilisateurs[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<GestionGroupesUtilisateurs> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<GestionGroupesUtilisateurs> {
    return this.service.create(parseOrBadRequest(GestionGroupesUtilisateursInputSchema, body) as Partial<GestionGroupesUtilisateurs>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<GestionGroupesUtilisateurs> {
    return this.service.update(id, parseOrBadRequest(GestionGroupesUtilisateursInputSchema, body) as Partial<GestionGroupesUtilisateurs>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
