import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put, Query } from '@nestjs/common';
import { estConfirme } from '../../../../core/confirmation';
import { parseOrBadRequest } from '../../../../core/validation';
import type { ValeurDecimale } from '../../domain/rules/decimal';
import type { Sv8Volume } from '../../domain/sv8-volume';
import { SaisieSv8Service, type DetailSv8 } from '../../application/saisie-sv8.service';
import { Sv8VolumeService } from '../../application/sv8-volume.service';
import { ChangerZoneSchema, DetailSv8Schema, SaisieLigneSv8Schema, TauxSv8Schema } from '../schemas/saisie-en-masse.schema';
import { Sv8VolumeInputSchema } from '../schemas/sv8-volume.schema';

/** /sv8_volume : mêmes opérations que openapi.json, plus le détail SV8 de ZI_DR_SV8 (CONTRAT.md). */
@Controller("sv8_volume")
export class Sv8VolumeController {
  constructor(
    private readonly service: Sv8VolumeService,
    private readonly saisie: SaisieSv8Service,
  ) {}

  @Get()
  list(): Promise<Sv8Volume[]> {
    return this.service.list();
  }

  /** ZI_DR_SV8.MAJ_TAUX_SV8 : taux d'une ligne au choix du produit ou de la zone. */
  @Get('taux')
  taux(@Query() query: unknown): Promise<{ TAUX: ValeurDecimale; ALCLIV: ValeurDecimale }> {
    const q = parseOrBadRequest(TauxSv8Schema, query);
    return this.saisie.taux(q.IDZONE_VITICOLE, q.IDSV8_PRODUIT, q.HLPRO, q.TAUX, q.ALCLIV);
  }

  /** ZI_DR_SV8 › Voir (AFFICHE_DETAIL_SV8) : détail SV8, initialisé depuis la zone s'il est vide. */
  @Post('voir')
  @HttpCode(200)
  voir(@Body() body: unknown): Promise<DetailSv8> {
    const { IDAPPORTEURS, CAMPAGNE } = parseOrBadRequest(DetailSv8Schema, body);
    return this.saisie.voir(IDAPPORTEURS, CAMPAGNE);
  }

  /** ZI_DR_SV8.CMB_ZONE_VITICOLE : zone de l'apporteur, puis réinitialisation confirmée du SV8. */
  @Post('zone')
  @HttpCode(200)
  changerZone(@Body() body: unknown): Promise<DetailSv8> {
    const { IDAPPORTEURS, CAMPAGNE, IDZONE_VITICOLE } = parseOrBadRequest(ChangerZoneSchema, body);
    return this.saisie.changerZone(IDAPPORTEURS, CAMPAGNE, IDZONE_VITICOLE, estConfirme(body));
  }

  /** ZI_DR_SV8, Événement 20 de la grille SV8 : enregistrement d'une ligne. */
  @Post('saisie')
  @HttpCode(200)
  enregistrerSaisie(@Body() body: unknown): Promise<Sv8Volume> {
    return this.saisie.enregistrerLigne(parseOrBadRequest(SaisieLigneSv8Schema, body));
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<Sv8Volume> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<Sv8Volume> {
    return this.service.create(parseOrBadRequest(Sv8VolumeInputSchema, body) as Partial<Sv8Volume>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<Sv8Volume> {
    return this.service.update(id, parseOrBadRequest(Sv8VolumeInputSchema, body) as Partial<Sv8Volume>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
