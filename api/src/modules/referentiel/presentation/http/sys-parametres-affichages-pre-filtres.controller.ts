import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { SysParametresAffichagesPreFiltres } from '../../domain/sys-parametres-affichages-pre-filtres';
import { SysParametresAffichagesPreFiltresService } from '../../application/sys-parametres-affichages-pre-filtres.service';
import { SysParametresAffichagesPreFiltresInputSchema } from '../schemas/sys-parametres-affichages-pre-filtres.schema';

/** /sys_parametres_affichages_pre_filtres : mêmes opérations que openapi.json. */
@Controller("sys_parametres_affichages_pre_filtres")
export class SysParametresAffichagesPreFiltresController {
  constructor(private readonly service: SysParametresAffichagesPreFiltresService) {}

  @Get()
  list(): Promise<SysParametresAffichagesPreFiltres[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<SysParametresAffichagesPreFiltres> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<SysParametresAffichagesPreFiltres> {
    return this.service.create(parseOrBadRequest(SysParametresAffichagesPreFiltresInputSchema, body) as Partial<SysParametresAffichagesPreFiltres>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<SysParametresAffichagesPreFiltres> {
    return this.service.update(id, parseOrBadRequest(SysParametresAffichagesPreFiltresInputSchema, body) as Partial<SysParametresAffichagesPreFiltres>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
