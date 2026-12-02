import { Body, Controller, Get, HttpCode, Param, Post, Query } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { Bannette, EtapeCycleDeVie, FactureAchat } from '../../domain/facture-achat';
import type { Periode } from '../../domain/rules/liste-factures';
import {
  TraitementFacturesService,
  type DemandeEnvoyee,
  type FactureImportee,
  type PdfFacture,
} from '../../application/traitement-factures.service';
import { AppliquerStatutSchema, CycleDeVieSchema, DeplacerSchema, ImporterSchema, ListeFacturesSchema } from '../schemas/factures-d-achat.schema';

/** /factures-d-achat : Traitement factures d'achat (CONTRAT.md). */
@Controller('factures-d-achat')
export class FacturesDAchatController {
  constructor(private readonly service: TraitementFacturesService) {}

  /** Affiche_Liste_Facture_Achat (ouverture, Visualiser F5, Bannettes à traiter). */
  @Get()
  lister(@Query() query: unknown): Promise<FactureAchat[]> {
    const lu = parseOrBadRequest(ListeFacturesSchema, query);
    const bannettes = (lu.bannettes ?? '')
      .split(',')
      .map((v) => v.trim())
      .filter((v) => v !== '');
    return this.service.listerFactures({ bannettes, typeDate: lu.typeDate ?? 0, du: lu.du, au: lu.au, siren: lu.siren });
  }

  /** Déclarations globales : période proposée à l'ouverture. */
  @Get('periode-par-defaut')
  periode(): Periode {
    return this.service.periodeParDefaut();
  }

  /** Charge_Liste_Bannette. */
  @Get('bannettes')
  bannettes(): Promise<Bannette[]> {
    return this.service.bannettes();
  }

  /** Clic sur « Cycle de vie » (vue facture) ou « Bannette » (vue bannette). */
  @Get(':uuid/cycle-de-vie')
  cycleDeVie(@Param('uuid') uuid: string, @Query() query: unknown): Promise<EtapeCycleDeVie[]> {
    return this.service.cycleDeVie(uuid, parseOrBadRequest(CycleDeVieSchema, query).vue ?? 'facture');
  }

  /** Affiche_PDF. */
  @Get(':uuid/pdf')
  pdf(@Param('uuid') uuid: string): Promise<PdfFacture> {
    return this.service.pdf(uuid);
  }

  /** Importer. */
  @Post('importer')
  @HttpCode(200)
  importer(@Body() body: unknown): Promise<FactureImportee> {
    return this.service.importer(parseOrBadRequest(ImporterSchema, body).uuids);
  }

  /** Déplacer (MCTX_Deplacement_Bannette). */
  @Post('deplacer')
  @HttpCode(200)
  deplacer(@Body() body: unknown): Promise<DemandeEnvoyee> {
    const lu = parseOrBadRequest(DeplacerSchema, body);
    return this.service.deplacer(lu.factures, lu.uuidBannette);
  }

  /** Appliquer statut (MCTX_Appliquer_Statut). */
  @Post('appliquer-statut')
  @HttpCode(200)
  appliquerStatut(@Body() body: unknown): Promise<DemandeEnvoyee> {
    const lu = parseOrBadRequest(AppliquerStatutSchema, body);
    return this.service.appliquerStatut(lu.factures, lu.statut);
  }
}
