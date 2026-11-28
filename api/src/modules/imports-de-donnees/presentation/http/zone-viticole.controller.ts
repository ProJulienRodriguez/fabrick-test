import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { ZoneViticole } from '../../domain/zone-viticole';
import { ZoneViticoleService } from '../../application/zone-viticole.service';
import { ZoneViticoleInputSchema } from '../schemas/zone-viticole.schema';

/** /zone_viticole : mêmes opérations que openapi.json. */
@Controller("zone_viticole")
export class ZoneViticoleController {
  constructor(private readonly service: ZoneViticoleService) {}

  @Get()
  list(): Promise<ZoneViticole[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<ZoneViticole> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<ZoneViticole> {
    return this.service.create(parseOrBadRequest(ZoneViticoleInputSchema, body) as Partial<ZoneViticole>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<ZoneViticole> {
    return this.service.update(id, parseOrBadRequest(ZoneViticoleInputSchema, body) as Partial<ZoneViticole>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
