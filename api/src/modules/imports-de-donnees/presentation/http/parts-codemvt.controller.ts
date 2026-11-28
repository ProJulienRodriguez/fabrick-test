import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { PartsCodemvt } from '../../domain/parts-codemvt';
import { PartsCodemvtService } from '../../application/parts-codemvt.service';
import { PartsCodemvtInputSchema } from '../schemas/parts-codemvt.schema';

/** /parts_codemvt : mêmes opérations que openapi.json. */
@Controller("parts_codemvt")
export class PartsCodemvtController {
  constructor(private readonly service: PartsCodemvtService) {}

  @Get()
  list(): Promise<PartsCodemvt[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<PartsCodemvt> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<PartsCodemvt> {
    return this.service.create(parseOrBadRequest(PartsCodemvtInputSchema, body) as Partial<PartsCodemvt>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<PartsCodemvt> {
    return this.service.update(id, parseOrBadRequest(PartsCodemvtInputSchema, body) as Partial<PartsCodemvt>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
