import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put, Query } from '@nestjs/common';
import { estConfirme } from '../../../../core/confirmation';
import { parseOrBadRequest } from '../../../../core/validation';
import type { PartsHistoriqueMvt } from '../../domain/parts-historique-mvt';
import type { AnalyseParts } from '../../domain/rules/controle-sur-dr';
import { NOMBRE_RECOLTES_PAR_DEFAUT, PART_POUR_VOLUME_PAR_DEFAUT } from '../../domain/rules/controle-sur-dr';
import { ArreteDesPartsService, type ResultatArrete } from '../../application/arrete-des-parts.service';
import { ControlePartsSurDrService } from '../../application/controle-parts-sur-dr.service';
import { ExportAgService, type ExportAg } from '../../application/export-ag.service';
import { PartsHistoriqueMvtService } from '../../application/parts-historique-mvt.service';
import { PartsHistoriqueMvtInputSchema } from '../schemas/parts-historique-mvt.schema';
import { ArreteSchema, ControleSurDrSchema, DevaliderSchema, ExportAgSchema, SuppressionSelectionSchema } from '../schemas/operations-parts.schema';

const confirme = (valeur: unknown): boolean => estConfirme({ confirme: valeur });

/** /parts_historique_mvt : opérations d'openapi.json, plus les opérations décrites dans CONTRAT.md. */
@Controller("parts_historique_mvt")
export class PartsHistoriqueMvtController {
  constructor(
    private readonly service: PartsHistoriqueMvtService,
    private readonly arrete: ArreteDesPartsService,
    private readonly controle: ControlePartsSurDrService,
    private readonly exportAgService: ExportAgService,
  ) {}

  @Get()
  list(): Promise<PartsHistoriqueMvt[]> {
    return this.service.list();
  }

  /** Contrôle des parts sociales sur déclaration de récolte › Visualiser (déclarée avant :id). */
  @Get('controle-sur-dr')
  controleSurDr(@Query() query: unknown): Promise<AnalyseParts[]> {
    const lu = parseOrBadRequest(ControleSurDrSchema, query);
    const apporteurs = (lu.apporteurs ?? '')
      .split(',')
      .map((v) => Number(v.trim()))
      .filter((v) => Number.isInteger(v) && v > 0);
    return this.controle.analyser({
      nombreRecoltes: lu.nombreRecoltes ?? NOMBRE_RECOLTES_PAR_DEFAUT,
      partPourVolume: lu.partPourVolume ?? PART_POUR_VOLUME_PAR_DEFAUT,
      apporteurs,
    });
  }

  /** Exportation des parts sociales Invitation AG › ouverture et « Visualiser » (déclarée avant :id). */
  @Get('export-ag')
  exportAg(@Query() query: unknown): Promise<ExportAg> {
    return this.exportAgService.lire(parseOrBadRequest(ExportAgSchema, query).campagne);
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<PartsHistoriqueMvt> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<PartsHistoriqueMvt> {
    return this.service.create(parseOrBadRequest(PartsHistoriqueMvtInputSchema, body) as Partial<PartsHistoriqueMvt>);
  }

  /** Fiche mouvement part sociale › OK (F5) / Nouveau, en création : règles de la fiche (CONTRAT.md). */
  @Post('creer')
  creer(@Body() body: unknown): Promise<PartsHistoriqueMvt> {
    return this.service.creer(parseOrBadRequest(PartsHistoriqueMvtInputSchema, body) as Partial<PartsHistoriqueMvt>);
  }

  /** Fiche mouvement part sociale › OK (F5), en modification : règles de la fiche (CONTRAT.md). */
  @Post(':id/modifier')
  @HttpCode(200)
  modifier(@Param('id') id: string, @Body() body: unknown): Promise<PartsHistoriqueMvt> {
    return this.service.modifier(id, parseOrBadRequest(PartsHistoriqueMvtInputSchema, body) as Partial<PartsHistoriqueMvt>);
  }

  /** Suppression d'un mouvement : confirmation [APP2-R40], puis [COM-R37] [COM-R38]. */
  @Post(':id/supprimer')
  @HttpCode(204)
  supprimer(@Param('id') id: string, @Body() body: unknown): Promise<void> {
    return this.service.supprimer(id, estConfirme(body));
  }

  /** Écran principal › Arrêté des parts sociales. */
  @Post('arreter')
  @HttpCode(200)
  arreter(@Body() body: unknown): Promise<ResultatArrete> {
    const lu = parseOrBadRequest(ArreteSchema, body);
    return this.arrete.arreter({ date: lu.date, confirme: confirme(lu.confirme), confirmeAnterieur: confirme(lu.confirmeAnterieur) });
  }

  /** Liste de l'historique des parts sociales › Supprimer (sélection). */
  @Post('supprimer')
  @HttpCode(204)
  supprimerSelection(@Body() body: unknown): Promise<void> {
    const lu = parseOrBadRequest(SuppressionSelectionSchema, body);
    return this.service.supprimerSelection(lu.ids.map(String), confirme(lu.confirme));
  }

  /** Fiche mouvement part sociale › Dévalider. */
  @Post(':id/devalider')
  @HttpCode(200)
  devalider(@Param('id') id: string, @Body() body: unknown): Promise<PartsHistoriqueMvt> {
    return this.service.devalider(id, parseOrBadRequest(DevaliderSchema, body ?? {}).motDePasse);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<PartsHistoriqueMvt> {
    return this.service.update(id, parseOrBadRequest(PartsHistoriqueMvtInputSchema, body) as Partial<PartsHistoriqueMvt>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
