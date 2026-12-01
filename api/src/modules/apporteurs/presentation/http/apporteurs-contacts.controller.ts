import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put, Query } from '@nestjs/common';
import { estConfirme } from '../../../../core/confirmation';
import { lireLecture, type Page } from '../../../../core/persistence/lecture';
import { parseOrBadRequest } from '../../../../core/validation';
import type { ApporteursContacts } from '../../domain/apporteurs-contacts';
import { ApporteursContactsService } from '../../application/apporteurs-contacts.service';
import { ApporteursContactsInputSchema, AssocierContactsSchema } from '../schemas/apporteurs-contacts.schema';

/** Propriétés d'APPORTEURS_CONTACTS admises comme filtre ou tri de `page`. */
const PROPRIETES = Object.keys(ApporteursContactsInputSchema.shape);

/** /apporteurs_contacts : opérations d'openapi.json, plus `page`, `associer` et `:id/supprimer` (CONTRAT.md). */
@Controller("apporteurs_contacts")
export class ApporteursContactsController {
  constructor(private readonly service: ApporteursContactsService) {}

  @Get()
  list(): Promise<ApporteursContacts[]> {
    return this.service.list();
  }

  /** Liste filtrée et paginée (`?IDAPPORTEURS=1`). */
  @Get('page')
  page(@Query() query: unknown): Promise<Page<ApporteursContacts>> {
    return this.service.page(lireLecture(query, PROPRIETES));
  }

  /** Associe des contacts à un apporteur, sans doublon (Fiche Apporteur.Ajouter_Selection_P1_3). */
  @Post('associer')
  @HttpCode(200)
  async associer(@Body() body: unknown): Promise<{ elements: ApporteursContacts[] }> {
    const demande = parseOrBadRequest(AssocierContactsSchema, body);
    return { elements: await this.service.associer(demande.IDAPPORTEURS, demande.IDCONTACTS) };
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<ApporteursContacts> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<ApporteursContacts> {
    return this.service.create(parseOrBadRequest(ApporteursContactsInputSchema, body) as Partial<ApporteursContacts>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<ApporteursContacts> {
    return this.service.update(id, parseOrBadRequest(ApporteursContactsInputSchema, body) as Partial<ApporteursContacts>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }

  /** Dissociation depuis la fiche apporteur ; `?confirme=true` : « Dissocier ce contact de l'apporteur ? » acceptée ([APP2-R39]). */
  @Post(':id/supprimer')
  @HttpCode(204)
  supprimer(@Param('id') id: string, @Query() query: unknown): Promise<void> {
    return this.service.supprimer(id, estConfirme(query));
  }
}
