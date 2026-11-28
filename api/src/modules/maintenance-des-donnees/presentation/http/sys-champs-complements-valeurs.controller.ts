import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { SysChampsComplementsValeurs } from '../../domain/sys-champs-complements-valeurs';
import { SysChampsComplementsValeursService } from '../../application/sys-champs-complements-valeurs.service';
import { SysChampsComplementsValeursInputSchema } from '../schemas/sys-champs-complements-valeurs.schema';

/** /sys_champs_complements_valeurs : mêmes opérations que openapi.json. */
@Controller("sys_champs_complements_valeurs")
export class SysChampsComplementsValeursController {
  constructor(private readonly service: SysChampsComplementsValeursService) {}

  @Get()
  list(): Promise<SysChampsComplementsValeurs[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<SysChampsComplementsValeurs> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<SysChampsComplementsValeurs> {
    return this.service.create(parseOrBadRequest(SysChampsComplementsValeursInputSchema, body) as Partial<SysChampsComplementsValeurs>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<SysChampsComplementsValeurs> {
    return this.service.update(id, parseOrBadRequest(SysChampsComplementsValeursInputSchema, body) as Partial<SysChampsComplementsValeurs>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
