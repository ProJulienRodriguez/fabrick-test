import { Body, Controller, HttpCode, Post } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { FacturesEntetes } from '../../domain/factures-entetes';
import { FacturationService, type ControlePrefacture } from '../../application/facturation.service';
import { ControlePrefactureSchema, GenererFactureSchema, PassageEnFacturesSchema } from '../schemas/facturation.schema';

/** Actions de facturation des écrans préfacture (CONTRAT.md du module). */
@Controller('factures_entetes')
export class FacturationController {
  constructor(private readonly facturation: FacturationService) {}

  /** Feux de Controle_Prefacture (lecture calculée, aucune écriture). */
  @Post('controler-prefacture')
  @HttpCode(200)
  controler(@Body() body: unknown): Promise<ControlePrefacture> {
    return this.facturation.controler(parseOrBadRequest(ControlePrefactureSchema, body));
  }

  /** Fiche préfacture › Edition › « Edition facture » (Genere_Facture). */
  @Post('generer')
  generer(@Body() body: unknown): Promise<FacturesEntetes> {
    const demande = parseOrBadRequest(GenererFactureSchema, body);
    return this.facturation.generer(demande.IDPREFACTURES_ENTETES, demande.confirmeAvertissements === true);
  }

  /** Liste des préfactures › édition « CO-FA-02 » : passage des préfactures en factures. */
  @Post('generer-lot')
  async genererLot(@Body() body: unknown): Promise<{ factures: FacturesEntetes[] }> {
    const demande = parseOrBadRequest(PassageEnFacturesSchema, body ?? {});
    return { factures: await this.facturation.passerEnFactures({ ...demande, confirme: demande.confirme === true }) };
  }
}
