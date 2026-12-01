import { Controller, Get, Headers, Query } from '@nestjs/common';
import { lireCookie } from '../../../../core/securite/cookie-de-session';
import { parseOrBadRequest } from '../../../../core/validation';
import { ParametreDeSessionService, type ParametreLu } from '../../application/parametre-de-session.service';
import { ParametreSchema } from '../schemas/connexion.schema';

/** Lecture d'un paramètre selon la session (CONTRAT.md du module, demande du lot L0). */
@Controller('parametres')
export class ParametresController {
  constructor(private readonly service: ParametreDeSessionService) {}

  @Get()
  lire(@Headers('cookie') cookie: string | undefined, @Query() query: unknown): Promise<ParametreLu> {
    const { famille, clef } = parseOrBadRequest(ParametreSchema, query);
    return this.service.lire(lireCookie(cookie), famille, clef);
  }
}
