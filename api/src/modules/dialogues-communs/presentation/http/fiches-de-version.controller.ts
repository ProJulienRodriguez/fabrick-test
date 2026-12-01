import { Controller, Get, Param, StreamableFile } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import { FichesDeVersionService, type FicheDeVersion } from '../../application/fiches-de-version.service';
import { NomDeFicheSchema } from '../schemas/fiches-de-version.schema';

/** /fiches_de_version : Fiches de version logiciel (liste LISTE_FVL, ouverture d'une fiche). Lecture seule. */
@Controller('fiches_de_version')
export class FichesDeVersionController {
  constructor(private readonly service: FichesDeVersionService) {}

  /** ChargeFICFVL : nom court et lien de chaque fiche, en ordre décroissant. */
  @Get()
  lister(): Promise<FicheDeVersion[]> {
    return this.service.lister();
  }

  /** OuvreFVL / LanceAppliAssociée : le PDF, affiché par le navigateur. */
  @Get(':nom')
  async lire(@Param('nom') nom: unknown): Promise<StreamableFile> {
    const nomCourt = parseOrBadRequest(NomDeFicheSchema, nom);
    const contenu = await this.service.lire(nomCourt);
    return new StreamableFile(contenu, {
      type: 'application/pdf',
      disposition: `inline; filename="${encodeURIComponent(nomCourt)}"`,
    });
  }
}
