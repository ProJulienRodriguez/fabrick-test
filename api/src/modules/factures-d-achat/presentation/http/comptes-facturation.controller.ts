import { Body, Controller, Get, HttpCode, Param, Post } from '@nestjs/common';
import { estConfirme } from '../../../../core/confirmation';
import { parseOrBadRequest } from '../../../../core/validation';
import type { BannetteLocale, CompteFacturation, FicheCompteFacturation } from '../../domain/compte-facturation';
import type { ValiditeCompte } from '../../domain/rules/compte';
import { BannettesLocalesService, type ResultatSynchronisation } from '../../application/bannettes-locales.service';
import { ComptesFacturationService } from '../../application/comptes-facturation.service';
import { CompteSchema, SupprimerSchema, TypeBannetteSchema, ValiditeCompteSchema } from '../schemas/factures-d-achat.schema';

/** /df_compte : Liste de comptes et Compte (fiche) (CONTRAT.md). */
@Controller('df_compte')
export class ComptesFacturationController {
  constructor(private readonly service: ComptesFacturationService) {}

  @Get()
  list(): Promise<CompteFacturation[]> {
    return this.service.list();
  }

  /** Contrôle de validité de compte (déclarée avant :id). */
  @Post('valider-compte')
  @HttpCode(200)
  validite(@Body() body: unknown): Promise<ValiditeCompte> {
    const lu = parseOrBadRequest(ValiditeCompteSchema, body);
    return this.service.validite(lu.Identifiant, lu.Secret, lu.id === undefined ? undefined : String(lu.id));
  }

  /** Compte (fiche), Nouveau › OK. */
  @Post('creer')
  creer(@Body() body: unknown): Promise<CompteFacturation> {
    return this.service.creer(parseOrBadRequest(CompteSchema, body));
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<FicheCompteFacturation> {
    return this.service.get(id);
  }

  /** Compte (fiche), Modifier › OK. */
  @Post(':id/modifier')
  @HttpCode(200)
  modifier(@Param('id') id: string, @Body() body: unknown): Promise<CompteFacturation> {
    const { version, ...saisie } = parseOrBadRequest(CompteSchema, body);
    return this.service.modifier(id, saisie, version);
  }

  /** Liste de comptes › Supprimer (Suppr). */
  @Post(':id/supprimer')
  @HttpCode(204)
  supprimer(@Param('id') id: string, @Body() body: unknown): Promise<void> {
    return this.service.supprimer(id, estConfirme(parseOrBadRequest(SupprimerSchema, body ?? {})));
  }
}

/** /df_bannette : onglet « Liste des bannettes » de la Liste de comptes (CONTRAT.md). */
@Controller('df_bannette')
export class BannettesLocalesController {
  constructor(private readonly service: BannettesLocalesService) {}

  @Get()
  list(): Promise<BannetteLocale[]> {
    return this.service.list();
  }

  /** Synchronisation. */
  @Post('synchroniser')
  @HttpCode(200)
  synchroniser(): Promise<ResultatSynchronisation> {
    return this.service.synchroniser();
  }

  /** Type_DOc (sortie du champ). */
  @Post(':id/modifier-type')
  @HttpCode(200)
  modifierType(@Param('id') id: string, @Body() body: unknown): Promise<BannetteLocale> {
    return this.service.modifierType(id, parseOrBadRequest(TypeBannetteSchema, body).Type);
  }
}
