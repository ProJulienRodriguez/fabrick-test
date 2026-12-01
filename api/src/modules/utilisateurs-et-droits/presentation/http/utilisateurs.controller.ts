import { Body, Controller, Get, HttpCode, Param, Post } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { UtilisateurAffiche } from '../../domain/utilisateur';
import { UtilisateursService } from '../../application/utilisateurs.service';
import { SuppressionUtilisateurSchema, UtilisateurSchema } from '../schemas/operations.schema';

/** Gestion des utilisateurs (liste, suppression) et Création/Modification d'un utilisateur (fiche, création, modification) : CONTRAT.md. */
@Controller('utilisateurs')
export class UtilisateursController {
  constructor(private readonly service: UtilisateursService) {}

  @Get()
  lister(): Promise<UtilisateurAffiche[]> {
    return this.service.lister();
  }

  @Get(':login')
  lire(@Param('login') login: string): Promise<UtilisateurAffiche> {
    return this.service.lire(login);
  }

  @Post('creer')
  creer(@Body() body: unknown): Promise<UtilisateurAffiche> {
    return this.service.creer(parseOrBadRequest(UtilisateurSchema, body));
  }

  @Post('modifier')
  @HttpCode(200)
  modifier(@Body() body: unknown): Promise<UtilisateurAffiche> {
    return this.service.modifier(parseOrBadRequest(UtilisateurSchema, body));
  }

  @Post('supprimer')
  @HttpCode(204)
  async supprimer(@Body() body: unknown): Promise<void> {
    const { Login, confirme } = parseOrBadRequest(SuppressionUtilisateurSchema, body);
    await this.service.supprimer(Login, confirme);
  }
}
