import { Body, Controller, HttpCode, Post } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { EtatSelectionRapide, ResultatSelectionRapide } from '../../domain/selection-rapide';
import { SelectionRapideService } from '../../application/selection-rapide.service';
import { SelectionRapideSchema } from '../schemas/selection-rapide.schema';

/**
 * Sélection rapide des apporteurs (écran `selection-rapide`, Sélection rapide %1) : CONTRAT.md. Les autres routes de
 * /apporteurs (opérations d'openapi.json) sont servies par leur module ; celles-ci ne les recouvrent pas.
 */
@Controller('apporteurs')
export class SelectionRapideController {
  constructor(private readonly service: SelectionRapideService) {}

  /** « Simulation » (Simuler → Genere_Selection). */
  @Post('selection-rapide')
  @HttpCode(200)
  simuler(@Body() body: unknown): Promise<ResultatSelectionRapide> {
    return this.service.simuler(parseOrBadRequest(SelectionRapideSchema, body) as EtatSelectionRapide);
  }

  /** « Valider » (RAD_VALIDE → Genere_Selection, Applique_Filtre_A_Liste). */
  @Post('selection-rapide/valider')
  @HttpCode(200)
  valider(@Body() body: unknown): Promise<ResultatSelectionRapide> {
    return this.service.valider(parseOrBadRequest(SelectionRapideSchema, body) as EtatSelectionRapide);
  }
}
