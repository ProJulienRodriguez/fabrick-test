import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { SysParametresVersion } from '../../domain/sys-parametres-version';
import { SysParametresVersionService } from '../../application/sys-parametres-version.service';
import { SysParametresVersionInputSchema } from '../schemas/sys-parametres-version.schema';

/** /sys_parametres_version : mêmes opérations que openapi.json. */
@Controller("sys_parametres_version")
export class SysParametresVersionController {
  constructor(private readonly service: SysParametresVersionService) {}

  @Get()
  list(): Promise<SysParametresVersion[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<SysParametresVersion> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<SysParametresVersion> {
    return this.service.create(parseOrBadRequest(SysParametresVersionInputSchema, body) as Partial<SysParametresVersion>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<SysParametresVersion> {
    return this.service.update(id, parseOrBadRequest(SysParametresVersionInputSchema, body) as Partial<SysParametresVersion>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
