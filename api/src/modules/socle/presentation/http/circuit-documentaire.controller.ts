import { Body, Controller, Get, Headers, HttpCode, Param, Post, Query, StreamableFile } from '@nestjs/common';
import { SessionsPort } from '../../../../core/securite/sessions';
import { parseOrBadRequest } from '../../../../core/validation';
import type { GedCircuit, GedObjet } from '../../domain/ged-circuit';
import {
  CircuitDocumentaireService,
  type CircuitDuDocument,
  type FicheEtape,
  type SuiteDuCircuit,
} from '../../application/circuit-documentaire.service';
import {
  ConsulterCircuitSchema,
  CreerEtapeSchema,
  FicheEtapeSchema,
  LibelleObjetSchema,
  ModifierEtapeSchema,
  PreparerObjetSchema,
  SupprimerEtapeSchema,
} from '../schemas/circuit-documentaire.schema';
import { loginConnecte } from './utilisateur-connecte';

/** /ged_circuit : onglet « Circuit du document » (Tab circuit doc) et fiche d'étape (Circuit du document), CONTRAT.md. */
@Controller('ged_circuit')
export class CircuitDocumentaireController {
  constructor(
    private readonly service: CircuitDocumentaireService,
    private readonly sessions: SessionsPort,
  ) {}

  @Get('circuit')
  async consulter(@Query() query: unknown, @Headers('cookie') cookie?: string): Promise<CircuitDuDocument> {
    const { fichier, numeroEnr } = parseOrBadRequest(ConsulterCircuitSchema, query);
    return this.service.consulter({ fichier, numeroEnr }, await loginConnecte(this.sessions, cookie));
  }

  @Post('objet')
  @HttpCode(200)
  async preparerObjet(@Body() body: unknown, @Headers('cookie') cookie?: string): Promise<GedObjet> {
    return this.service.preparerObjet(parseOrBadRequest(PreparerObjetSchema, body), await loginConnecte(this.sessions, cookie));
  }

  @Post('objet/:id/libelle')
  @HttpCode(204)
  async validerLibelleObjet(@Param('id') id: string, @Body() body: unknown): Promise<void> {
    await this.service.validerLibelleObjet(id, parseOrBadRequest(LibelleObjetSchema, body).libelleObjet);
  }

  @Get('fiche')
  async fiche(@Query() query: unknown, @Headers('cookie') cookie?: string): Promise<FicheEtape> {
    const demande = parseOrBadRequest(FicheEtapeSchema, query);
    return this.service.fiche(
      demande.mode,
      { idObjet: demande.IDObject_ICS, idDoc: demande.IDDoc, idEtape: demande.IDGED_CIRCUIT },
      await loginConnecte(this.sessions, cookie),
    );
  }

  @Post('etapes')
  @HttpCode(201)
  async creerEtape(@Body() body: unknown, @Headers('cookie') cookie?: string): Promise<SuiteDuCircuit> {
    const saisie = parseOrBadRequest(CreerEtapeSchema, body) as GedCircuit;
    return this.service.creerEtape(saisie, await loginConnecte(this.sessions, cookie));
  }

  @Post('etapes/:id/modifier')
  @HttpCode(200)
  async modifierEtape(@Param('id') id: string, @Body() body: unknown, @Headers('cookie') cookie?: string): Promise<SuiteDuCircuit> {
    const saisie = parseOrBadRequest(ModifierEtapeSchema, body) as GedCircuit;
    return this.service.modifierEtape(id, saisie, await loginConnecte(this.sessions, cookie));
  }

  @Post('etapes/:id/supprimer')
  @HttpCode(200)
  async supprimerEtape(@Param('id') id: string, @Body() body: unknown, @Headers('cookie') cookie?: string): Promise<SuiteDuCircuit> {
    const { confirme } = parseOrBadRequest(SupprimerEtapeSchema, body ?? {});
    return this.service.supprimerEtape(id, confirme, await loginConnecte(this.sessions, cookie));
  }
}

/** /ged_doc/:id/contenu : document attaché à une étape (COL_Trombone → Affiche_Doc), téléchargé par le navigateur. */
@Controller('ged_doc')
export class DocumentGedController {
  constructor(private readonly service: CircuitDocumentaireService) {}

  @Get(':id/contenu')
  async contenu(@Param('id') id: string): Promise<StreamableFile> {
    const { nom, contenu } = await this.service.contenuDocument(id);
    return new StreamableFile(contenu, {
      type: 'application/octet-stream',
      disposition: `attachment; filename="${nom.replace(/"/g, '')}"`,
      length: contenu.length,
    });
  }
}
