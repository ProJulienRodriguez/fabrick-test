import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { PartsTypes } from '../../domain/parts-types';
import { PartsTypesService } from '../../application/parts-types.service';
import { PartsTypesInputSchema } from '../schemas/parts-types.schema';

/** /parts_types : mêmes opérations que openapi.json. */
@Controller("parts_types")
export class PartsTypesController {
  constructor(private readonly service: PartsTypesService) {}

  @Get()
  list(): Promise<PartsTypes[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<PartsTypes> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<PartsTypes> {
    return this.service.create(parseOrBadRequest(PartsTypesInputSchema, body) as Partial<PartsTypes>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<PartsTypes> {
    return this.service.update(id, parseOrBadRequest(PartsTypesInputSchema, body) as Partial<PartsTypes>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
