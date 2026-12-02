import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put, Query } from '@nestjs/common';
import { lireLecture, type Page } from '../../../../core/persistence/lecture';
import { parseOrBadRequest } from '../../../../core/validation';
import type { Apports } from '../../domain/apports';
import { AffecterDegreService } from '../../application/affecter-degre.service';
import { ApportsService } from '../../application/apports.service';
import { BonificationDegreService, type CompteRenduBonification } from '../../application/bonification-degre.service';
import { PreparerCreationApportService, type CreationPreparee } from '../../application/preparer-creation-apport.service';
import { RepartitionCaveGroupementService } from '../../application/repartition-cave-groupement.service';
import { SupprimerApportsService, type CompteRenduTraitement } from '../../application/supprimer-apports.service';
import { ZoneViticoleService } from '../../application/zone-viticole.service';
import { ApportsInputSchema } from '../schemas/apports.schema';
import {
  AffectationDegreSchema,
  BonificationSchema,
  PreparationCreationSchema,
  RepartitionSchema,
  SuppressionApportsSchema,
  ZoneViticoleSchema,
} from '../schemas/traitements-apports.schema';

/** /apports : mêmes opérations que openapi.json, plus les traitements des écrans (CONTRAT.md). */
@Controller("apports")
export class ApportsController {
  constructor(
    private readonly service: ApportsService,
    private readonly suppression: SupprimerApportsService,
    private readonly zoneViticole: ZoneViticoleService,
    private readonly degres: AffecterDegreService,
    private readonly bonification: BonificationDegreService,
    private readonly repartition: RepartitionCaveGroupementService,
    private readonly creation: PreparerCreationApportService,
  ) {}

  @Get()
  list(): Promise<Apports[]> {
    return this.service.list();
  }

  /** Liste des apports : lecture paginée (?page, taille, tri, sens, filtres d'égalité sur les colonnes). */
  @Get('page')
  page(@Query() query: unknown): Promise<Page<Apports>> {
    return this.service.page(lireLecture(query, Object.keys(ApportsInputSchema.shape)));
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<Apports> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<Apports> {
    return this.service.create(parseOrBadRequest(ApportsInputSchema, body) as Partial<Apports>);
  }

  /** Liste des apports › Supprimer (annulation) / Administrateur (suppression). */
  @Post('supprimer')
  @HttpCode(200)
  supprimer(@Body() body: unknown): Promise<CompteRenduTraitement> {
    return this.suppression.supprimer(parseOrBadRequest(SuppressionApportsSchema, body));
  }

  /** Mise à jour de la zone viticole sur les apports › Valider. */
  @Post('zone-viticole')
  @HttpCode(200)
  modifierZoneViticole(@Body() body: unknown): Promise<CompteRenduTraitement> {
    return this.zoneViticole.modifier(parseOrBadRequest(ZoneViticoleSchema, body));
  }

  /** Modification des degrés › Appliquer. */
  @Post('degres')
  @HttpCode(200)
  affecterDegre(@Body() body: unknown): Promise<CompteRenduTraitement> {
    return this.degres.affecter(parseOrBadRequest(AffectationDegreSchema, body));
  }

  /** Appliquer la bonification de degré › Valider. */
  @Post('bonification-degre')
  @HttpCode(200)
  appliquerBonification(@Body() body: unknown): Promise<CompteRenduBonification> {
    return this.bonification.appliquer(parseOrBadRequest(BonificationSchema, body));
  }

  /** Répartition Cave-groupement › Valider. */
  @Post('repartition-cave-groupement')
  @HttpCode(200)
  genererRepartition(@Body() body: unknown): Promise<never> {
    return this.repartition.generer(parseOrBadRequest(RepartitionSchema, body));
  }

  /** Création d'apports › Valider : contrôle de la saisie avant l'ouverture de la fiche. */
  @Post('preparer-creation')
  @HttpCode(200)
  preparerCreation(@Body() body: unknown): CreationPreparee {
    return this.creation.preparer(parseOrBadRequest(PreparationCreationSchema, body));
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<Apports> {
    return this.service.update(id, parseOrBadRequest(ApportsInputSchema, body) as Partial<Apports>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
