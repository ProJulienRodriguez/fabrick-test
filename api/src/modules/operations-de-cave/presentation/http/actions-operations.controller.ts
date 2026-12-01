import { Body, Controller, HttpCode, Param, Post } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { Feu } from '../../domain/rules/controle-operation';
import { SupprimerOperationService } from '../../application/supprimer-operation.service';
import { ValiderOperationService, type DemandeOperation, type OperationValidee } from '../../application/valider-operation.service';
import { DemandeOperationSchema, DemandeSuppressionSchema } from '../schemas/actions-operations.schema';

/** Actions des écrans d'opération et de l'historique (CONTRAT.md du module). */
@Controller('operations_entetes')
export class ActionsOperationsController {
  constructor(
    private readonly validation: ValiderOperationService,
    private readonly suppression: SupprimerOperationService,
  ) {}

  /** Feux de Controle_Operation (lecture calculée, aucune écriture). */
  @Post('controler')
  @HttpCode(200)
  async controler(@Body() body: unknown): Promise<{ feux: Feu[] }> {
    return { feux: await this.validation.controler(parseOrBadRequest(DemandeOperationSchema, body) as DemandeOperation) };
  }

  /** « Valider » (BtnOK) des écrans Fen_Operation_*. */
  @Post('valider')
  valider(@Body() body: unknown): Promise<OperationValidee> {
    return this.validation.valider(parseOrBadRequest(DemandeOperationSchema, body) as DemandeOperation);
  }

  /** Historique des opérations › Supprimer (Supprime_Operation non silencieux). */
  @Post(':id/supprimer')
  @HttpCode(204)
  supprimer(@Param('id') id: string, @Body() body: unknown): Promise<void> {
    return this.suppression.supprimer(id, parseOrBadRequest(DemandeSuppressionSchema, body ?? {}), false);
  }
}
