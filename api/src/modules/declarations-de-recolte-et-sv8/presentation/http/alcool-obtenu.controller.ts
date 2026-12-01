import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put, Query } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { AlcoolObtenu } from '../../domain/alcool-obtenu';
import { AlcoolObtenuService } from '../../application/alcool-obtenu.service';
import { LectureApurementSv8Service } from '../../application/lecture-apurement-sv8.service';
import { AlcoolObtenuInputSchema } from '../schemas/alcool-obtenu.schema';
import type { ElementFeu } from '../../domain/rules/controles-apurement-sv8';
import type { LectureApurementSv8 } from '../../domain/rules/lecture-apurement-sv8';
import {
  ControleApurementSchema,
  EnregistrementAffectationSchema,
  EnregistrementAlcoolObtenuSchema,
  LectureAjustementSchema,
  LectureApurementSchema,
} from '../schemas/apurement-sv8.schema';
import type { LectureAjustementSv8 } from '../../domain/rules/ajustement-obtenu-sv8';

/** /alcool_obtenu : mêmes opérations que openapi.json. */
@Controller("alcool_obtenu")
export class AlcoolObtenuController {
  constructor(
    private readonly service: AlcoolObtenuService,
    private readonly lecture: LectureApurementSv8Service,
  ) {}

  @Get()
  list(): Promise<AlcoolObtenu[]> {
    return this.service.list();
  }

  /** Lecture de l'apurement SV8 (Initialiser_Ecran → Charger_Objet), voir CONTRAT.md. Déclarée avant GET /:id. */
  @Get('apurement-sv8')
  lireApurementSv8(@Query() query: unknown): Promise<LectureApurementSv8> {
    return this.lecture.lire(parseOrBadRequest(LectureApurementSchema, query).idSiteTravail);
  }

  /** Ajustement obtenu (RemplirDetail → CalculerValeurs), voir CONTRAT.md. Déclarée avant GET /:id. */
  @Get('ajustement-sv8')
  lireAjustementSv8(@Query() query: unknown): Promise<LectureAjustementSv8> {
    const { idApporteurApure, idApporteurNonApure } = parseOrBadRequest(LectureAjustementSchema, query);
    return this.lecture.lireAjustement(idApporteurApure, idApporteurNonApure);
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<AlcoolObtenu> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<AlcoolObtenu> {
    return this.service.create(parseOrBadRequest(AlcoolObtenuInputSchema, body) as Partial<AlcoolObtenu>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<AlcoolObtenu> {
    return this.service.update(id, parseOrBadRequest(AlcoolObtenuInputSchema, body) as Partial<AlcoolObtenu>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }

  /** Feux de l'apurement SV8 (controles_champs) : lecture calculée, voir CONTRAT.md. */
  @Post('controler-apurement-sv8')
  @HttpCode(200)
  async controlerApurementSv8(@Body() body: unknown): Promise<{ elements: ElementFeu[] }> {
    return { elements: await this.service.controlerApurementSv8(parseOrBadRequest(ControleApurementSchema, body)) };
  }

  /** Bouton « Enregistrer » de l'onglet alcool obtenu (Enreg_AlcoolObtenu). */
  @Post('enregistrer-apurement-sv8')
  @HttpCode(200)
  async enregistrerAlcoolObtenu(@Body() body: unknown): Promise<{ elements: AlcoolObtenu[] }> {
    return { elements: await this.service.enregistrerAlcoolObtenu(parseOrBadRequest(EnregistrementAlcoolObtenuSchema, body)) };
  }

  /** Bouton « Enregistrer » de l'onglet répartition de l'alcool obtenu (Enreg_AffectationObtenu). */
  @Post('enregistrer-affectation-sv8')
  @HttpCode(200)
  enregistrerAffectationObtenu(@Body() body: unknown): Promise<never> {
    return this.service.enregistrerAffectationObtenu(parseOrBadRequest(EnregistrementAffectationSchema, body));
  }
}
