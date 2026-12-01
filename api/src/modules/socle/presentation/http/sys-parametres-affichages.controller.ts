import { Body, Controller, Delete, Get, Headers, HttpCode, Param, Post, Put } from '@nestjs/common';
import { SessionsPort } from '../../../../core/securite/sessions';
import { parseOrBadRequest } from '../../../../core/validation';
import type { SysParametresAffichages } from '../../domain/sys-parametres-affichages';
import { SysParametresAffichagesService } from '../../application/sys-parametres-affichages.service';
import { SysParametresAffichagesInputSchema } from '../schemas/sys-parametres-affichages.schema';
import {
  ConfirmationSchema,
  EnregistrerChampsSchema,
  EnregistrerCouleursSchema,
  EnregistrerFiltreSchema,
  EnregistrerRegroupementSchema,
} from '../schemas/actions-affichages.schema';
import { loginConnecte } from './utilisateur-connecte';

/** /sys_parametres_affichages : mêmes opérations que openapi.json, plus les actions de l'écran Affichage (CONTRAT.md). */
@Controller("sys_parametres_affichages")
export class SysParametresAffichagesController {
  constructor(
    private readonly service: SysParametresAffichagesService,
    private readonly sessions: SessionsPort,
  ) {}

  @Get()
  list(): Promise<SysParametresAffichages[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<SysParametresAffichages> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<SysParametresAffichages> {
    return this.service.create(parseOrBadRequest(SysParametresAffichagesInputSchema, body) as Partial<SysParametresAffichages>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<SysParametresAffichages> {
    return this.service.update(id, parseOrBadRequest(SysParametresAffichagesInputSchema, body) as Partial<SysParametresAffichages>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }

  /** Affichage › Enregistrer ([COM-R323]). */
  @Post(':id/champs')
  @HttpCode(200)
  enregistrerChamps(@Param('id') id: string, @Body() body: unknown): Promise<SysParametresAffichages> {
    return this.service.enregistrerChamps(id, parseOrBadRequest(EnregistrerChampsSchema, body).Colonnes);
  }

  /** Affichage › Enregistrer (couleurs, [COM-R324]). */
  @Post(':id/couleurs')
  @HttpCode(200)
  enregistrerCouleurs(@Param('id') id: string, @Body() body: unknown): Promise<SysParametresAffichages> {
    return this.service.enregistrerCouleurs(id, parseOrBadRequest(EnregistrerCouleursSchema, body).lignes);
  }

  /** Affichage › Enregistrer (filtre, [COM-R325]). */
  @Post(':id/filtre')
  @HttpCode(200)
  enregistrerFiltre(@Param('id') id: string, @Body() body: unknown): Promise<SysParametresAffichages> {
    return this.service.enregistrerFiltre(id, parseOrBadRequest(EnregistrerFiltreSchema, body).lignes);
  }

  /** Affichage › Enregistrer ([COM-R326]). */
  @Post(':id/regroupement')
  @HttpCode(200)
  enregistrerRegroupement(@Param('id') id: string, @Body() body: unknown): Promise<SysParametresAffichages> {
    return this.service.enregistrerRegroupement(id, parseOrBadRequest(EnregistrerRegroupementSchema, body).Regroupement);
  }

  /** Affichage › Appliquer : suppression confirmée ([COM-R327], [COM-R328]). */
  @Post(':id/supprimer')
  @HttpCode(204)
  async supprimer(@Param('id') id: string, @Body() body: unknown, @Headers('cookie') cookie?: string): Promise<void> {
    const { confirme } = parseOrBadRequest(ConfirmationSchema, body ?? {});
    await this.service.supprimer(id, { confirme, login: await loginConnecte(this.sessions, cookie) });
  }
}
