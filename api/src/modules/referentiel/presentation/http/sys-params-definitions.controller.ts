import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { SysParamsDefinitions } from '../../domain/sys-params-definitions';
import { SysParamsDefinitionsService } from '../../application/sys-params-definitions.service';
import { SysParamsDefinitionsInputSchema } from '../schemas/sys-params-definitions.schema';

/** /sys_params_definitions : mêmes opérations que openapi.json. */
@Controller("sys_params_definitions")
export class SysParamsDefinitionsController {
  constructor(private readonly service: SysParamsDefinitionsService) {}

  @Get()
  list(): Promise<SysParamsDefinitions[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<SysParamsDefinitions> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<SysParamsDefinitions> {
    return this.service.create(parseOrBadRequest(SysParamsDefinitionsInputSchema, body) as Partial<SysParamsDefinitions>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<SysParamsDefinitions> {
    return this.service.update(id, parseOrBadRequest(SysParamsDefinitionsInputSchema, body) as Partial<SysParamsDefinitions>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
