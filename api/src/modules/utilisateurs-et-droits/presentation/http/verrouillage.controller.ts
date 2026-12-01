import { Body, Controller, HttpCode, Post } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import { VerrouillageService, type Verrouillage } from '../../application/verrouillage.service';
import { VerrouillageSchema } from '../schemas/operations.schema';

/** Verrouillage du mot de passe : « Verrouiller » et « Renouveler le verrouillage » (CONTRAT.md). */
@Controller('verrouillage')
export class VerrouillageController {
  constructor(private readonly service: VerrouillageService) {}

  @Post('verrouiller')
  @HttpCode(200)
  verrouiller(@Body() body: unknown): Promise<Verrouillage> {
    return this.service.verrouiller(parseOrBadRequest(VerrouillageSchema, body));
  }
}
