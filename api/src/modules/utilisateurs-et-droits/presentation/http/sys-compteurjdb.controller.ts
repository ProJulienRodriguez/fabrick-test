import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { SysCompteurJDB } from '../../domain/sys-compteurjdb';
import { SysCompteurJDBService } from '../../application/sys-compteurjdb.service';
import { SysCompteurJDBInputSchema } from '../schemas/sys-compteurjdb.schema';

/** /sys_compteurjdb : mêmes opérations que openapi.json. */
@Controller("sys_compteurjdb")
export class SysCompteurJDBController {
  constructor(private readonly service: SysCompteurJDBService) {}

  @Get()
  list(): Promise<SysCompteurJDB[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<SysCompteurJDB> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<SysCompteurJDB> {
    return this.service.create(parseOrBadRequest(SysCompteurJDBInputSchema, body) as Partial<SysCompteurJDB>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<SysCompteurJDB> {
    return this.service.update(id, parseOrBadRequest(SysCompteurJDBInputSchema, body) as Partial<SysCompteurJDB>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
