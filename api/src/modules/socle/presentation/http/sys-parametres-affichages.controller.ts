import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { SysParametresAffichages } from '../../domain/sys-parametres-affichages';
import { SysParametresAffichagesService } from '../../application/sys-parametres-affichages.service';
import { SysParametresAffichagesInputSchema } from '../schemas/sys-parametres-affichages.schema';

/** /sys_parametres_affichages : mêmes opérations que openapi.json. */
@Controller("sys_parametres_affichages")
export class SysParametresAffichagesController {
  constructor(private readonly service: SysParametresAffichagesService) {}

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
}
