import { Body, Controller, Get, HttpCode, Post, Query } from '@nestjs/common';
import { estConfirme } from '../../../../core/confirmation';
import { parseOrBadRequest } from '../../../../core/validation';
import { EnvoiEmailingService, type ResultatEnvoi } from '../../application/envoi-emailing.service';
import type { ModeEnvoi } from '../../domain/rules/envoi-emailing';
import { EnvoiEmailingSchema } from '../schemas/envoi-emailing.schema';

/**
 * Fiche envoi de courriel : mode proposé et action « Envoyer » (CONTRAT.md). Déclaré avant
 * EmailingEnteteController dans le module, pour que « mode-envoi » ne soit pas lu comme un identifiant.
 */
@Controller('emailing_entete')
export class EnvoiEmailingController {
  constructor(private readonly service: EnvoiEmailingService) {}

  @Get('mode-envoi')
  modeEnvoi(): Promise<{ modeEnvoi: ModeEnvoi }> {
    return this.service.modeEnvoi();
  }

  @Post('envoyer')
  @HttpCode(200)
  envoyer(@Body() body: unknown, @Query() query: unknown): Promise<ResultatEnvoi> {
    const demande = parseOrBadRequest(EnvoiEmailingSchema, body);
    return this.service.envoyer(demande, estConfirme(query) || estConfirme(body));
  }
}
