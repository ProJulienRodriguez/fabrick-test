import { Body, Controller, Get, HttpCode, Post } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { Groupe } from '../../domain/groupe';
import { GroupesService } from '../../application/groupes.service';
import { GroupeSchema, SuppressionGroupeSchema } from '../schemas/operations.schema';

/** Gestion des groupes d'utilisateurs : liste, « Créer », « Modifier », « Supprimer » (CONTRAT.md). */
@Controller('groupes')
export class GroupesController {
  constructor(private readonly service: GroupesService) {}

  @Get()
  lister(): Promise<Groupe[]> {
    return this.service.lister();
  }

  @Post('creer')
  creer(@Body() body: unknown): Promise<Groupe> {
    return this.service.creer(parseOrBadRequest(GroupeSchema, body));
  }

  @Post('modifier')
  @HttpCode(200)
  modifier(@Body() body: unknown): Promise<Groupe> {
    return this.service.modifier(parseOrBadRequest(GroupeSchema, body));
  }

  @Post('supprimer')
  @HttpCode(204)
  async supprimer(@Body() body: unknown): Promise<void> {
    await this.service.supprimer(parseOrBadRequest(SuppressionGroupeSchema, body).CodeGroupe);
  }
}
