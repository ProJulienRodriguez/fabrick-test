import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put, Query } from '@nestjs/common';
import { estConfirme } from '../../../../core/confirmation';
import { lireLecture, type Page } from '../../../../core/persistence/lecture';
import { parseOrBadRequest } from '../../../../core/validation';
import type { Cccavet4 } from '../../domain/cccavet4';
import type { RibDuBban } from '../../domain/rules/cle-bban';
import { Cccavet4Service } from '../../application/cccavet4.service';
import { Cccavet4InputSchema, IbanSaisiSchema, RibSaisiSchema } from '../schemas/cccavet4.schema';

/** Propriétés de CCCAVET4 admises comme filtre ou tri de `page`. */
const PROPRIETES = Object.keys(Cccavet4InputSchema.shape);

/** /cccavet4 : opérations d'openapi.json, plus `page`, `controler`, `maj-rib`, `cle-bban`, `cle-rib`, `creer`, `:id/modifier` et `:id/supprimer` (CONTRAT.md). */
@Controller("cccavet4")
export class Cccavet4Controller {
  constructor(private readonly service: Cccavet4Service) {}

  @Get()
  list(): Promise<Cccavet4[]> {
    return this.service.list();
  }

  /** Liste filtrée et paginée (`?IDAPPORTEURS=1&page=1&taille=50&tri=T4RIBNO`). */
  @Get('page')
  page(@Query() query: unknown): Promise<Page<Cccavet4>> {
    return this.service.page(lireLecture(query, PROPRIETES));
  }

  /** Questions « Valider quand même ? » de la fiche (Controle_Fiche_Local), sans enregistrer. */
  @Post('controler')
  @HttpCode(200)
  controler(@Body() body: unknown): { questions: string[] } {
    return { questions: this.service.controler(parseOrBadRequest(Cccavet4InputSchema, body) as Partial<Cccavet4>) };
  }

  /** R.I.B. tiré du BBAN d'un IBAN français (Fiche RIB/IBAN.MAJ_rib). */
  @Post('maj-rib')
  @HttpCode(200)
  majRib(@Body() body: unknown): RibDuBban {
    const saisie = parseOrBadRequest(IbanSaisiSchema, body);
    return this.service.ribDuBban(saisie.T4IBANCodePays, saisie.T4IBANBBAN);
  }

  /** Clé de l'IBAN (Composant_SEPA.Donne_Cle_BBAN). */
  @Post('cle-bban')
  @HttpCode(200)
  cleBban(@Body() body: unknown): { T4IBANCle: string } {
    const saisie = parseOrBadRequest(IbanSaisiSchema, body);
    return { T4IBANCle: this.service.cleBban(saisie.T4IBANCodePays, saisie.T4IBANBBAN) };
  }

  /** Clé R.I.B. calculée (Controle_Fiche_Local, « controle du rib »). */
  @Post('cle-rib')
  @HttpCode(200)
  cleRib(@Body() body: unknown): { T4RIBCLE: string } {
    const saisie = parseOrBadRequest(RibSaisiSchema, body);
    return { T4RIBCLE: this.service.cleRib(saisie.T4RIBBANQ, saisie.T4RIBGUI, saisie.T4RIBCPTE) };
  }

  /** Création depuis la fiche RIB/IBAN ; `?confirme=true` : questions « Valider quand même ? » acceptées. */
  @Post('creer')
  creer(@Body() body: unknown, @Query() query: unknown): Promise<Cccavet4> {
    return this.service.creer(parseOrBadRequest(Cccavet4InputSchema, body) as Partial<Cccavet4>, estConfirme(query));
  }

  /** Modification depuis la fiche RIB/IBAN ; `?confirme=true` : questions « Valider quand même ? » acceptées. */
  @Post(':id/modifier')
  @HttpCode(200)
  modifier(@Param('id') id: string, @Body() body: unknown, @Query() query: unknown): Promise<Cccavet4> {
    return this.service.modifier(id, parseOrBadRequest(Cccavet4InputSchema, body) as Partial<Cccavet4>, estConfirme(query));
  }

  /** Suppression depuis la fiche apporteur ou la liste ; `?confirme=true` : « Supprimer cet IBAN ? » acceptée ([APP2-R41]). */
  @Post(':id/supprimer')
  @HttpCode(204)
  supprimer(@Param('id') id: string, @Query() query: unknown): Promise<void> {
    return this.service.supprimer(id, estConfirme(query));
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<Cccavet4> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<Cccavet4> {
    return this.service.create(parseOrBadRequest(Cccavet4InputSchema, body) as Partial<Cccavet4>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<Cccavet4> {
    return this.service.update(id, parseOrBadRequest(Cccavet4InputSchema, body) as Partial<Cccavet4>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
