import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put, Query } from '@nestjs/common';
import { estConfirme } from '../../../../core/confirmation';
import { parseOrBadRequest } from '../../../../core/validation';
import type { BasePaiementCollecte } from '../../domain/base-paiement-collecte';
import type { LigneCollecteSaisie } from '../../domain/rules/affichage-collecte';
import { BasePaiementCollecteService } from '../../application/base-paiement-collecte.service';
import { SaisieCollecteService } from '../../application/saisie-collecte.service';
import { BasePaiementCollecteInputSchema } from '../schemas/base-paiement-collecte.schema';
import { FiltreSaisieSchema, SaisieCollecteSchema } from '../schemas/saisie-en-masse.schema';

/** /base_paiement_collecte : mêmes opérations que openapi.json, plus la grille ZI_COLLECTE (CONTRAT.md). */
@Controller("base_paiement_collecte")
export class BasePaiementCollecteController {
  constructor(
    private readonly service: BasePaiementCollecteService,
    private readonly saisie: SaisieCollecteService,
  ) {}

  @Get()
  list(): Promise<BasePaiementCollecte[]> {
    return this.service.list();
  }

  /** ZI_COLLECTE.AFFICHE_COLLECTE : lignes de la grille. */
  @Get('saisie')
  lignesSaisie(@Query() query: unknown): Promise<LigneCollecteSaisie[]> {
    return this.saisie.lister(parseOrBadRequest(FiltreSaisieSchema, query));
  }

  /** ZI_COLLECTE, Événement 20 de la grille : enregistrement d'une ligne. */
  @Post('saisie')
  @HttpCode(200)
  async enregistrerSaisie(@Body() body: unknown): Promise<{ collecte: BasePaiementCollecte | null }> {
    return { collecte: await this.saisie.enregistrer(parseOrBadRequest(SaisieCollecteSchema, body)) };
  }

  /** ZI_COLLECTE.Supp_COLLECTE : suppression confirmée. */
  @Post(':id/supprimer')
  @HttpCode(204)
  supprimerSaisie(@Param('id') id: string, @Body() body: unknown): Promise<void> {
    return this.saisie.supprimer(id, estConfirme(body));
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<BasePaiementCollecte> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<BasePaiementCollecte> {
    return this.service.create(parseOrBadRequest(BasePaiementCollecteInputSchema, body) as Partial<BasePaiementCollecte>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<BasePaiementCollecte> {
    return this.service.update(id, parseOrBadRequest(BasePaiementCollecteInputSchema, body) as Partial<BasePaiementCollecte>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
