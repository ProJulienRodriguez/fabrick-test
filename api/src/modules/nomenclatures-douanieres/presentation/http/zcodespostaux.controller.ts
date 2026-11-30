import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put, Query } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { Zcodespostaux } from '../../domain/zcodespostaux';
import type { ControleVille } from '../../domain/rules/villes-par-code-postal';
import { ZcodespostauxService, type VillesDuCodePostal } from '../../application/zcodespostaux.service';
import { ControleVilleSchema, VillesDuCodePostalSchema, ZcodespostauxInputSchema } from '../schemas/zcodespostaux.schema';

/** /zcodespostaux : mêmes opérations que openapi.json. */
@Controller("zcodespostaux")
export class ZcodespostauxController {
  constructor(private readonly service: ZcodespostauxService) {}

  @Get()
  list(): Promise<Zcodespostaux[]> {
    return this.service.list();
  }

  /** Villes d'un code postal (Fiche recette douanière, SAI_CODEPOSTAL — Sortie du champ) : CONTRAT.md. */
  @Get('par-code-postal')
  villesDuCodePostal(@Query() query: unknown): Promise<VillesDuCodePostal> {
    return this.service.villesDuCodePostal(parseOrBadRequest(VillesDuCodePostalSchema, query).codePostal);
  }

  /** Sortie du champ ville (Fiche recette douanière, COMBO_ZCODESPOSTAUX) : CONTRAT.md. */
  @Get('controle-ville')
  controlerVille(@Query() query: unknown): Promise<ControleVille> {
    const { ville, codePostal } = parseOrBadRequest(ControleVilleSchema, query);
    return this.service.controlerVille(ville, codePostal);
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<Zcodespostaux> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<Zcodespostaux> {
    return this.service.create(parseOrBadRequest(ZcodespostauxInputSchema, body) as Partial<Zcodespostaux>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<Zcodespostaux> {
    return this.service.update(id, parseOrBadRequest(ZcodespostauxInputSchema, body) as Partial<Zcodespostaux>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
