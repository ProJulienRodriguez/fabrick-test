import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put, Query } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { SysChampsComplementsDefinition } from '../../domain/sys-champs-complements-definition';
import type { ColonneChampComplementaire } from '../../domain/rules/colonnes-champs-complementaires';
import { SysChampsComplementsDefinitionService } from '../../application/sys-champs-complements-definition.service';
import {
  ColonnesChampsComplementairesSchema,
  SysChampsComplementsDefinitionInputSchema,
  ValidationChampComplementaireSchema,
} from '../schemas/sys-champs-complements-definition.schema';

/** /sys_champs_complements_definition : mêmes opérations que openapi.json. */
@Controller("sys_champs_complements_definition")
export class SysChampsComplementsDefinitionController {
  constructor(private readonly service: SysChampsComplementsDefinitionService) {}

  @Get()
  list(): Promise<SysChampsComplementsDefinition[]> {
    return this.service.list();
  }

  /** Colonnes champs complémentaires d'une table (Compléments, CONTRAT.md). Déclarée avant :id. */
  @Get('colonnes')
  colonnes(@Query() query: unknown): Promise<ColonneChampComplementaire[]> {
    return this.service.colonnes(parseOrBadRequest(ColonnesChampsComplementairesSchema, query).table);
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<SysChampsComplementsDefinition> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<SysChampsComplementsDefinition> {
    return this.service.create(parseOrBadRequest(SysChampsComplementsDefinitionInputSchema, body) as Partial<SysChampsComplementsDefinition>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<SysChampsComplementsDefinition> {
    return this.service.update(id, parseOrBadRequest(SysChampsComplementsDefinitionInputSchema, body) as Partial<SysChampsComplementsDefinition>);
  }

  /** Compléments › OK avec la table liée de l'écran (CONTRAT.md). */
  @Post(':id/valider')
  @HttpCode(200)
  valider(@Param('id') id: string, @Body() body: unknown): Promise<SysChampsComplementsDefinition> {
    const demande = parseOrBadRequest(ValidationChampComplementaireSchema, body);
    return this.service.valider(id, {
      tableHfLie: demande.tableHfLie,
      champs: demande.champs as Partial<SysChampsComplementsDefinition>,
    });
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
