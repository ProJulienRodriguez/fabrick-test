import { Body, Controller, Delete, Get, Headers, HttpCode, Param, Post, Put } from '@nestjs/common';
import { SessionsPort } from '../../../../core/securite/sessions';
import { parseOrBadRequest } from '../../../../core/validation';
import type { SysParametresAffichagesDefaut } from '../../domain/sys-parametres-affichages-defaut';
import { SysParametresAffichagesDefautService } from '../../application/sys-parametres-affichages-defaut.service';
import { SysParametresAffichagesDefautInputSchema } from '../schemas/sys-parametres-affichages-defaut.schema';
import { ConfirmationSchema, DefinirParDefautSchema } from '../schemas/actions-affichages.schema';
import { loginConnecte } from './utilisateur-connecte';

/** /sys_parametres_affichages_defaut : mêmes opérations que openapi.json, plus « Définit par défaut » (CONTRAT.md). */
@Controller("sys_parametres_affichages_defaut")
export class SysParametresAffichagesDefautController {
  constructor(
    private readonly service: SysParametresAffichagesDefautService,
    private readonly sessions: SessionsPort,
  ) {}

  @Get()
  list(): Promise<SysParametresAffichagesDefaut[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<SysParametresAffichagesDefaut> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<SysParametresAffichagesDefaut> {
    return this.service.create(parseOrBadRequest(SysParametresAffichagesDefautInputSchema, body) as Partial<SysParametresAffichagesDefaut>);
  }

  /** Affichage › Définit par défaut ([COM-R316]). */
  @Post('definir')
  async definir(@Body() body: unknown, @Headers('cookie') cookie?: string): Promise<SysParametresAffichagesDefaut> {
    const { IDParametres_Affichages, confirme } = parseOrBadRequest(DefinirParDefautSchema, body);
    return this.service.definirParDefaut(IDParametres_Affichages, { confirme, login: await loginConnecte(this.sessions, cookie) });
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<SysParametresAffichagesDefaut> {
    return this.service.update(id, parseOrBadRequest(SysParametresAffichagesDefautInputSchema, body) as Partial<SysParametresAffichagesDefaut>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }

  /** Affichage › Ne plus définir comme affichage par défaut ([COM-R319]). */
  @Post(':id/retirer')
  @HttpCode(204)
  async retirer(@Param('id') id: string, @Body() body: unknown, @Headers('cookie') cookie?: string): Promise<void> {
    const { confirme } = parseOrBadRequest(ConfirmationSchema, body ?? {});
    await this.service.retirerParDefaut(id, { confirme, login: await loginConnecte(this.sessions, cookie) });
  }
}
