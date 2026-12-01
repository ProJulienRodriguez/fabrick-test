import { Body, Controller, Delete, Get, Headers, HttpCode, Param, Post, Put, Query } from '@nestjs/common';
import { lireCookie } from '../../../../core/securite/cookie-de-session';
import { SessionsPort } from '../../../../core/securite/sessions';
import { parseOrBadRequest } from '../../../../core/validation';
import type { PiecesJointes } from '../../domain/pieces-jointes';
import { PiecesJointesLieesService } from '../../application/pieces-jointes-liees.service';
import { PiecesJointesService } from '../../application/pieces-jointes.service';
import { PiecesJointesInputSchema } from '../schemas/pieces-jointes.schema';
import { EnregistrerPiecesLieesSchema, PiecesLieesSchema } from '../schemas/saisie-en-masse.schema';

/** /pieces_jointes : mêmes opérations que openapi.json, plus la fenêtre interne des pièces jointes (CONTRAT.md). */
@Controller("pieces_jointes")
export class PiecesJointesController {
  constructor(
    private readonly service: PiecesJointesService,
    private readonly liees: PiecesJointesLieesService,
    private readonly sessions: SessionsPort,
  ) {}

  @Get()
  list(): Promise<PiecesJointes[]> {
    return this.service.list();
  }

  /** Charger_Pieces_Jointes : pièces de l'enregistrement lié. */
  @Get('liees')
  lister(@Query() query: unknown): Promise<PiecesJointes[]> {
    const { Table_Liee, IDEnreg_Liee } = parseOrBadRequest(PiecesLieesSchema, query);
    return this.liees.lister(Table_Liee, IDEnreg_Liee);
  }

  /** Enregistrer_Pieces_Jointes : la grille entière ; l'opérateur est l'utilisateur de la session. */
  @Post('liees')
  @HttpCode(200)
  async enregistrer(@Body() body: unknown, @Headers('cookie') cookie?: string): Promise<PiecesJointes[]> {
    const { Table_Liee, IDEnreg_Liee, lignes } = parseOrBadRequest(EnregistrerPiecesLieesSchema, body);
    const jeton = lireCookie(cookie);
    const operateur = jeton ? (await this.sessions.lire(jeton))?.login : undefined;
    return this.liees.enregistrer(Table_Liee, IDEnreg_Liee, lignes, operateur);
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<PiecesJointes> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<PiecesJointes> {
    return this.service.create(parseOrBadRequest(PiecesJointesInputSchema, body) as Partial<PiecesJointes>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<PiecesJointes> {
    return this.service.update(id, parseOrBadRequest(PiecesJointesInputSchema, body) as Partial<PiecesJointes>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
