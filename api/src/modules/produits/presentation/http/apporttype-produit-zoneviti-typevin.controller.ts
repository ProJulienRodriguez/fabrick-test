import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put, Query } from '@nestjs/common';
import { estConfirme } from '../../../../core/confirmation';
import { parseOrBadRequest } from '../../../../core/validation';
import type { ApporttypeProduitZonevitiTypevin } from '../../domain/apporttype-produit-zoneviti-typevin';
import type { ProduitPropose } from '../../domain/rules/produits-proposes';
import { ApporttypeProduitZonevitiTypevinService } from '../../application/apporttype-produit-zoneviti-typevin.service';
import {
  ApporttypeProduitZonevitiTypevinInputSchema,
  CompositionQuerySchema,
  EnregistrementCompositionSchema,
} from '../schemas/apporttype-produit-zoneviti-typevin.schema';

/** /apporttype_produit_zoneviti_typevin : opérations d'openapi.json, plus `composition`, `produits-proposes` et `enregistrer-composition` (CONTRAT.md). */
@Controller("apporttype_produit_zoneviti_typevin")
export class ApporttypeProduitZonevitiTypevinController {
  constructor(private readonly service: ApporttypeProduitZonevitiTypevinService) {}

  @Get()
  list(): Promise<ApporttypeProduitZonevitiTypevin[]> {
    return this.service.list();
  }

  /** Composition d'un type d'apport (Remplir_Table_Produits, CopierDepuis_Type). */
  @Get('composition')
  async composition(@Query() query: unknown): Promise<{ elements: ApporttypeProduitZonevitiTypevin[] }> {
    return { elements: await this.service.composition(parseOrBadRequest(CompositionQuerySchema, query).IDAPPORT_TYPE) };
  }

  /** Liste « Produit » de la sélection d'une ligne (AjouterModifier_Selection). */
  @Get('produits-proposes')
  async produitsProposes(): Promise<{ elements: ProduitPropose[] }> {
    return { elements: await this.service.produitsProposes() };
  }

  /** Enregistrement de la composition (RADApres_Enregistrement) ; `?confirme=true` répond Oui à la question produit vin. */
  @Post('enregistrer-composition')
  @HttpCode(200)
  async enregistrerComposition(@Body() body: unknown, @Query() query: unknown): Promise<{ elements: ApporttypeProduitZonevitiTypevin[] }> {
    const { IDAPPORT_TYPE, lignes } = parseOrBadRequest(EnregistrementCompositionSchema, body);
    return { elements: await this.service.enregistrerComposition(IDAPPORT_TYPE, lignes as Array<Partial<ApporttypeProduitZonevitiTypevin>>, estConfirme(query)) };
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<ApporttypeProduitZonevitiTypevin> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<ApporttypeProduitZonevitiTypevin> {
    return this.service.create(parseOrBadRequest(ApporttypeProduitZonevitiTypevinInputSchema, body) as Partial<ApporttypeProduitZonevitiTypevin>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<ApporttypeProduitZonevitiTypevin> {
    return this.service.update(id, parseOrBadRequest(ApporttypeProduitZonevitiTypevinInputSchema, body) as Partial<ApporttypeProduitZonevitiTypevin>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
