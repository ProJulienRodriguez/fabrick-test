import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { SysParamsValeurs } from '../../domain/sys-params-valeurs';
import { SysParamsValeursService } from '../../application/sys-params-valeurs.service';
import { SysParamsValeursInputSchema } from '../schemas/sys-params-valeurs.schema';

/** /sys_params_valeurs : mêmes opérations que openapi.json. */
@Controller("sys_params_valeurs")
export class SysParamsValeursController {
  constructor(private readonly service: SysParamsValeursService) {}

  @Get()
  list(): Promise<SysParamsValeurs[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<SysParamsValeurs> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<SysParamsValeurs> {
    return this.service.create(parseOrBadRequest(SysParamsValeursInputSchema, body) as Partial<SysParamsValeurs>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<SysParamsValeurs> {
    return this.service.update(id, parseOrBadRequest(SysParamsValeursInputSchema, body) as Partial<SysParamsValeurs>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
