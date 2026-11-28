import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { SysChampsComplementsDefinition } from '../../domain/sys-champs-complements-definition';
import { SysChampsComplementsDefinitionService } from '../../application/sys-champs-complements-definition.service';
import { SysChampsComplementsDefinitionInputSchema } from '../schemas/sys-champs-complements-definition.schema';

/** /sys_champs_complements_definition : mêmes opérations que openapi.json. */
@Controller("sys_champs_complements_definition")
export class SysChampsComplementsDefinitionController {
  constructor(private readonly service: SysChampsComplementsDefinitionService) {}

  @Get()
  list(): Promise<SysChampsComplementsDefinition[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<SysChampsComplementsDefinition> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<SysChampsComplementsDefinition> {
    return this.service.create(parseOrBadRequest(SysChampsComplementsDefinitionInputSchema, body) as Partial<SysChampsComplementsDefinition>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<SysChampsComplementsDefinition> {
    return this.service.update(id, parseOrBadRequest(SysChampsComplementsDefinitionInputSchema, body) as Partial<SysChampsComplementsDefinition>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
