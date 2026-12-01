import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put, Query } from '@nestjs/common';
import { estConfirme } from '../../../../core/confirmation';
import { parseOrBadRequest } from '../../../../core/validation';
import type { ApportTransfert } from '../../domain/apport-transfert';
import type { ElementFeu } from '../../domain/rules/controle-transfert';
import { ApportTransfertService } from '../../application/apport-transfert.service';
import type { ProduitDisponible } from '../../application/ports/contexte-transfert.port';
import { ApportTransfertInputSchema, CritereProduitsDisponiblesSchema } from '../schemas/apport-transfert.schema';

/** Drapeau `deverrouille` de l'adresse (« Déverrouiller les erreurs bloquantes ») : même forme que `confirme`. */
function estDeverrouille(query: unknown): boolean {
  const valeur = typeof query === 'object' && query !== null ? (query as { deverrouille?: unknown }).deverrouille : undefined;
  return estConfirme({ confirme: valeur });
}

/** /apport_transfert : opérations d'openapi.json, plus `controler`, `produits-disponibles`, `creer` et `:id/modifier` (CONTRAT.md). */
@Controller("apport_transfert")
export class ApportTransfertController {
  constructor(private readonly service: ApportTransfertService) {}

  @Get()
  list(): Promise<ApportTransfert[]> {
    return this.service.list();
  }

  /** Feux de la fiche (Actualiser_Feux) pour une saisie, sans enregistrer. */
  @Post('controler')
  @HttpCode(200)
  async controler(@Body() body: unknown): Promise<{ elements: ElementFeu[] }> {
    return { elements: await this.service.controler(parseOrBadRequest(ApportTransfertInputSchema, body) as Partial<ApportTransfert>) };
  }

  /** Table des produits disponibles de la fiche ; `connu: false` tant que la requête d'origine n'est pas traduite. */
  @Get('produits-disponibles')
  async produitsDisponibles(@Query() query: unknown): Promise<{ connu: boolean; elements: ProduitDisponible[] }> {
    const lignes = await this.service.produitsDisponibles(parseOrBadRequest(CritereProduitsDisponiblesSchema, query));
    return { connu: lignes !== undefined, elements: lignes ?? [] };
  }

  /** Création depuis la fiche transfert : règles de la fiche ; `?deverrouille=true` lève les feux débloquables. */
  @Post('creer')
  creer(@Body() body: unknown, @Query() query: unknown): Promise<ApportTransfert> {
    return this.service.creer(parseOrBadRequest(ApportTransfertInputSchema, body) as Partial<ApportTransfert>, estDeverrouille(query));
  }

  /** Modification depuis la fiche ; `?confirme=true` (liaison SV8) et `?deverrouille=true` (feux débloquables). */
  @Post(':id/modifier')
  @HttpCode(200)
  modifier(@Param('id') id: string, @Body() body: unknown, @Query() query: unknown): Promise<ApportTransfert> {
    const saisie = parseOrBadRequest(ApportTransfertInputSchema, body) as Partial<ApportTransfert>;
    return this.service.modifier(id, saisie, estConfirme(query), estDeverrouille(query));
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<ApportTransfert> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<ApportTransfert> {
    return this.service.create(parseOrBadRequest(ApportTransfertInputSchema, body) as Partial<ApportTransfert>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<ApportTransfert> {
    return this.service.update(id, parseOrBadRequest(ApportTransfertInputSchema, body) as Partial<ApportTransfert>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
