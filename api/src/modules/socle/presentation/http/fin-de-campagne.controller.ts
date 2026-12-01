import { Body, Controller, Headers, HttpCode, Post } from '@nestjs/common';
import { SessionsPort } from '../../../../core/securite/sessions';
import { parseOrBadRequest } from '../../../../core/validation';
import { FinDeCampagneService } from '../../application/fin-de-campagne.service';
import { FinDeCampagneSchema } from '../schemas/fin-de-campagne.schema';
import { loginConnecte } from './utilisateur-connecte';

/** POST /api/societe/fin-de-campagne : action « Fin de campagne » de l'écran principal (CONTRAT.md). */
@Controller('societe')
export class FinDeCampagneController {
  constructor(
    private readonly service: FinDeCampagneService,
    private readonly sessions: SessionsPort,
  ) {}

  @Post('fin-de-campagne')
  @HttpCode(204)
  async executer(@Body() body: unknown, @Headers('cookie') cookie?: string): Promise<void> {
    const demande = parseOrBadRequest(FinDeCampagneSchema, body);
    await this.service.executer({ ...demande, utilisateur: await loginConnecte(this.sessions, cookie) });
  }
}
