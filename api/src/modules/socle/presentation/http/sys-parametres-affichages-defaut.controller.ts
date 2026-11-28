import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { SysParametresAffichagesDefaut } from '../../domain/sys-parametres-affichages-defaut';
import { SysParametresAffichagesDefautService } from '../../application/sys-parametres-affichages-defaut.service';
import { SysParametresAffichagesDefautInputSchema } from '../schemas/sys-parametres-affichages-defaut.schema';

/** /sys_parametres_affichages_defaut : mêmes opérations que openapi.json. */
@Controller("sys_parametres_affichages_defaut")
export class SysParametresAffichagesDefautController {
  constructor(private readonly service: SysParametresAffichagesDefautService) {}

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

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<SysParametresAffichagesDefaut> {
    return this.service.update(id, parseOrBadRequest(SysParametresAffichagesDefautInputSchema, body) as Partial<SysParametresAffichagesDefaut>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
