import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put, Query } from '@nestjs/common';
import { estConfirme } from '../../../../core/confirmation';
import { parseOrBadRequest } from '../../../../core/validation';
import type { DeclarationRecolte } from '../../domain/declaration-recolte';
import type { LigneDeclarationSaisie } from '../../domain/rules/affichage-dr';
import { DeclarationRecolteService } from '../../application/declaration-recolte.service';
import {
  SaisieDeclarationsService,
  type DeclarationEnregistree,
  type ReglagesDrSv8,
} from '../../application/saisie-declarations.service';
import { DeclarationRecolteInputSchema } from '../schemas/declaration-recolte.schema';
import { FiltreSaisieSchema, SaisieDeclarationSchema } from '../schemas/saisie-en-masse.schema';

/** /declaration_recolte : mêmes opérations que openapi.json, plus la grille des déclarations de ZI_DR_SV8 (CONTRAT.md). */
@Controller("declaration_recolte")
export class DeclarationRecolteController {
  constructor(
    private readonly service: DeclarationRecolteService,
    private readonly saisie: SaisieDeclarationsService,
  ) {}

  @Get()
  list(): Promise<DeclarationRecolte[]> {
    return this.service.list();
  }

  /** ZI_DR_SV8 › Déclarations globales : paramètres lus à l'ouverture ([COM-R3], [COM-R4], [COM-R5]). */
  @Get('saisie/reglages')
  reglagesSaisie(): Promise<ReglagesDrSv8> {
    return this.saisie.reglages();
  }

  /** ZI_DR_SV8.AFFICHE_DR : lignes de la grille. */
  @Get('saisie')
  lignesSaisie(@Query() query: unknown): Promise<LigneDeclarationSaisie[]> {
    return this.saisie.lister(parseOrBadRequest(FiltreSaisieSchema, query));
  }

  /** ZI_DR_SV8.VALIDE_SAISIE_DR : enregistrement d'une ligne (et du SV8 du produit par défaut). */
  @Post('saisie')
  @HttpCode(200)
  enregistrerSaisie(@Body() body: unknown): Promise<DeclarationEnregistree> {
    return this.saisie.enregistrer(parseOrBadRequest(SaisieDeclarationSchema, body));
  }

  /** ZI_DR_SV8.Supp_DECLARATION : suppression confirmée. */
  @Post(':id/supprimer')
  @HttpCode(204)
  supprimerSaisie(@Param('id') id: string, @Body() body: unknown): Promise<void> {
    return this.saisie.supprimer(id, estConfirme(body));
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<DeclarationRecolte> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<DeclarationRecolte> {
    return this.service.create(parseOrBadRequest(DeclarationRecolteInputSchema, body) as Partial<DeclarationRecolte>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<DeclarationRecolte> {
    return this.service.update(id, parseOrBadRequest(DeclarationRecolteInputSchema, body) as Partial<DeclarationRecolte>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
