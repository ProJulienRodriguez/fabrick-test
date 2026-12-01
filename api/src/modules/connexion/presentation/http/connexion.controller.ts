import { Body, Controller, Get, Headers, HttpCode, Post, Query, Res, UseGuards } from '@nestjs/common';
import { cookieDeSession, cookieDeSessionEfface, lireCookie } from '../../../../core/securite/cookie-de-session';
import { GardeOrigine } from '../../../../core/securite/garde-origine';
import { parseOrBadRequest } from '../../../../core/validation';
import { ConnexionService } from '../../application/connexion.service';
import type { EtatExpiration } from '../../domain/rules/expiration-mot-de-passe';
import { ExpirationSchema, ModifierMotDePasseSchema, SeConnecterSchema } from '../schemas/connexion.schema';

/** Réponse HTTP : seul l'en-tête Set-Cookie est posé ici. */
interface ReponseHttp {
  setHeader(nom: string, valeur: string): unknown;
}

/** Opérations de l'écran Connexion (Connexion) : CONTRAT.md du module. */
@Controller('gpu_histomdp')
export class ConnexionController {
  constructor(private readonly service: ConnexionService) {}

  @Post('se-connecter')
  @HttpCode(200)
  @UseGuards(GardeOrigine)
  async seConnecter(@Body() body: unknown, @Res({ passthrough: true }) reponse: ReponseHttp): Promise<{ login: string; superviseur: boolean }> {
    const { login, superviseur, jeton } = await this.service.seConnecter(parseOrBadRequest(SeConnecterSchema, body));
    reponse.setHeader('Set-Cookie', cookieDeSession(jeton));
    return { login, superviseur };
  }

  @Post('se-deconnecter')
  @HttpCode(204)
  @UseGuards(GardeOrigine)
  async seDeconnecter(@Headers('cookie') cookie: string | undefined, @Res({ passthrough: true }) reponse: ReponseHttp): Promise<void> {
    await this.service.seDeconnecter(lireCookie(cookie));
    reponse.setHeader('Set-Cookie', cookieDeSessionEfface());
  }

  @Get('expiration')
  expiration(@Query() query: unknown): Promise<EtatExpiration> {
    return this.service.controlerExpiration(parseOrBadRequest(ExpirationSchema, query).login);
  }

  @Post('modifier-mot-de-passe')
  @HttpCode(200)
  @UseGuards(GardeOrigine)
  modifierMotDePasse(@Body() body: unknown): Promise<EtatExpiration> {
    return this.service.modifierMotDePasse(parseOrBadRequest(ModifierMotDePasseSchema, body));
  }
}
