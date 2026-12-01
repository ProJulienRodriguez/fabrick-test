import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put, Query } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { DrmCompteursAlcoolMensuel } from '../../domain/drm-compteurs-alcool-mensuel';
import { type ControleDrm, DrmCompteursAlcoolMensuelService } from '../../application/drm-compteurs-alcool-mensuel.service';
import { DepotDrmService, type LectureDepotDrm, type QuestionValidationDepot } from '../../application/depot-drm.service';
import { DrmCompteursAlcoolMensuelInputSchema } from '../schemas/drm-compteurs-alcool-mensuel.schema';
import { GenerationDrmService, type ResultatDrm } from '../../application/generation-drm.service';
import {
  DemandeDrmSchema,
  DemandeGenerationDrmSchema,
  DevalidationDepotDrmSchema,
  QuestionValidationDepotDrmSchema,
  ValidationDepotDrmSchema,
} from '../schemas/drm.schema';

/**
 * /drm_compteurs_alcool_mensuel : opérations d'openapi.json, plus les actions de l'édition de la DRM
 * (Edition de la DRM) et de la validation du dépôt (Validation du dépôt de la DRM), décrites dans CONTRAT.md. Les routes nommées sont
 * déclarées avant « :id ».
 */
@Controller("drm_compteurs_alcool_mensuel")
export class DrmCompteursAlcoolMensuelController {
  constructor(
    private readonly service: DrmCompteursAlcoolMensuelService,
    private readonly depot: DepotDrmService,
    private readonly generation: GenerationDrmService,
  ) {}

  @Get()
  list(): Promise<DrmCompteursAlcoolMensuel[]> {
    return this.service.list();
  }

  @Get('depot-drm')
  lireDepot(): Promise<LectureDepotDrm> {
    return this.depot.lire();
  }

  /** Contrôles [DR-R1] à [DR-R3] de « Valider (Entrée) » et question [DR-R4], sans écriture. */
  @Get('valider-depot-drm/question')
  questionValidationDepot(@Query() query: unknown): Promise<QuestionValidationDepot> {
    const demande = parseOrBadRequest(QuestionValidationDepotDrmSchema, query);
    return this.depot.questionValidation(demande.moisAValider === undefined ? {} : { moisAValider: demande.moisAValider });
  }

  @Post('valider-depot-drm')
  @HttpCode(200)
  validerDepot(@Body() body: unknown): Promise<LectureDepotDrm> {
    const demande = parseOrBadRequest(ValidationDepotDrmSchema, body);
    return this.depot.valider({ ...(demande.moisAValider === undefined ? {} : { moisAValider: demande.moisAValider }), confirme: demande.confirme === true });
  }

  @Post('devalider-depot-drm')
  @HttpCode(200)
  devaliderDepot(@Body() body: unknown): Promise<LectureDepotDrm> {
    const demande = parseOrBadRequest(DevalidationDepotDrmSchema, body);
    return this.depot.devalider({ ...(demande.motDePasse === undefined ? {} : { motDePasse: demande.motDePasse }), confirme: demande.confirme === true });
  }

  @Post('controler-drm')
  @HttpCode(200)
  controler(@Body() body: unknown): Promise<ControleDrm> {
    return this.service.controler(parseOrBadRequest(DemandeDrmSchema, body));
  }

  @Post('generer-drm')
  @HttpCode(200)
  generer(@Body() body: unknown): Promise<ResultatDrm> {
    return this.generation.generer(parseOrBadRequest(DemandeGenerationDrmSchema, body));
  }

  @Post('creer')
  creer(@Body() body: unknown): Promise<DrmCompteursAlcoolMensuel> {
    return this.service.creer(parseOrBadRequest(DrmCompteursAlcoolMensuelInputSchema, body) as Partial<DrmCompteursAlcoolMensuel>);
  }

  @Post(':id/supprimer')
  @HttpCode(204)
  supprimer(@Param('id') id: string): Promise<void> {
    return this.service.supprimer(id);
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<DrmCompteursAlcoolMensuel> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<DrmCompteursAlcoolMensuel> {
    return this.service.create(parseOrBadRequest(DrmCompteursAlcoolMensuelInputSchema, body) as Partial<DrmCompteursAlcoolMensuel>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<DrmCompteursAlcoolMensuel> {
    return this.service.update(id, parseOrBadRequest(DrmCompteursAlcoolMensuelInputSchema, body) as Partial<DrmCompteursAlcoolMensuel>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
