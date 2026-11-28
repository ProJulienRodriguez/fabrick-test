import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { TypesDroits } from '../../domain/types-droits';
import { TypesDroitsService } from '../../application/types-droits.service';
import { TypesDroitsInputSchema } from '../schemas/types-droits.schema';

/** /types_droits : mêmes opérations que openapi.json. */
@Controller("types_droits")
export class TypesDroitsController {
  constructor(private readonly service: TypesDroitsService) {}

  @Get()
  list(): Promise<TypesDroits[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<TypesDroits> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<TypesDroits> {
    return this.service.create(parseOrBadRequest(TypesDroitsInputSchema, body) as Partial<TypesDroits>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<TypesDroits> {
    return this.service.update(id, parseOrBadRequest(TypesDroitsInputSchema, body) as Partial<TypesDroits>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
