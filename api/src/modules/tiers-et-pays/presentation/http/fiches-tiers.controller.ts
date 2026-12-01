import { Body, Controller, Get, HttpCode, Param, Post } from '@nestjs/common';
import type { z } from 'zod';
import { parseOrBadRequest } from '../../../../core/validation';
import { FichesTiersService } from '../../application/fiches-tiers.service';
import type { FicheEnregistree, FicheTiers, SaisieFiche } from '../../domain/fiches-tiers';
import {
  ClientsFicheSchema,
  CourtiersFicheSchema,
  FournisseursFicheSchema,
  TransporteursFicheSchema,
} from '../schemas/fiches-tiers.schema';

/**
 * Opérations des fiches de tiers (CONTRAT.md) : `creation/valeurs-initiales`, `controler`, `creer`,
 * `:id/modifier`. Les listes et le CRUD restent ceux du module propriétaire de la table (GET /api/clients…).
 * Aucune route n'a un seul segment après la ressource en GET : pas de collision avec `GET /<ressource>/:id`.
 */
export abstract class FicheTiersController {
  protected constructor(
    private readonly service: FichesTiersService,
    private readonly fiche: FicheTiers,
    private readonly schema: z.ZodType<SaisieFiche>,
  ) {}

  /** Valeurs proposées à l'ouverture de la fiche en création (RADAffiche_Local). */
  @Get('creation/valeurs-initiales')
  valeursInitiales(): Readonly<Record<string, string>> {
    return this.service.valeursInitiales(this.fiche);
  }

  /** Contrôle de la fiche (Controle_Fiche_Local), sans enregistrer. */
  @Post('controler')
  @HttpCode(200)
  controler(@Body() body: unknown): { valide: true } {
    this.service.controler(this.fiche, this.lire(body));
    return { valide: true };
  }

  /** OK (F5) / Nouveau (Ins.) en création. */
  @Post('creer')
  creer(@Body() body: unknown): Promise<FicheEnregistree> {
    return this.service.creer(this.fiche, this.lire(body));
  }

  /** OK (F5) en modification : corps = fiche complète. */
  @Post(':id/modifier')
  @HttpCode(200)
  modifier(@Param('id') id: string, @Body() body: unknown): Promise<FicheEnregistree> {
    return this.service.modifier(this.fiche, id, this.lire(body));
  }

  private lire(body: unknown): SaisieFiche {
    return parseOrBadRequest(this.schema, body);
  }
}

/** /clients : Fiche client. */
@Controller('clients')
export class ClientsFicheController extends FicheTiersController {
  constructor(service: FichesTiersService) {
    super(service, 'clients', ClientsFicheSchema);
  }
}

/** /courtiers : Fiche courtier. */
@Controller('courtiers')
export class CourtiersFicheController extends FicheTiersController {
  constructor(service: FichesTiersService) {
    super(service, 'courtiers', CourtiersFicheSchema);
  }
}

/** /fournisseurs : Fiche fournisseur. */
@Controller('fournisseurs')
export class FournisseursFicheController extends FicheTiersController {
  constructor(service: FichesTiersService) {
    super(service, 'fournisseurs', FournisseursFicheSchema);
  }
}

/** /transporteurs : Fiche transporteur. */
@Controller('transporteurs')
export class TransporteursFicheController extends FicheTiersController {
  constructor(service: FichesTiersService) {
    super(service, 'transporteurs', TransporteursFicheSchema);
  }
}
