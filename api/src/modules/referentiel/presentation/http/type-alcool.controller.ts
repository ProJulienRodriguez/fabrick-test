import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { TypeAlcool } from '../../domain/type-alcool';
import { TypeAlcoolService } from '../../application/type-alcool.service';
import { TypeAlcoolInputSchema } from '../schemas/type-alcool.schema';

/** /type_alcool : mêmes opérations que openapi.json. */
@Controller("type_alcool")
export class TypeAlcoolController {
  constructor(private readonly service: TypeAlcoolService) {}

  @Get()
  list(): Promise<TypeAlcool[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<TypeAlcool> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<TypeAlcool> {
    return this.service.create(parseOrBadRequest(TypeAlcoolInputSchema, body) as Partial<TypeAlcool>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<TypeAlcool> {
    return this.service.update(id, parseOrBadRequest(TypeAlcoolInputSchema, body) as Partial<TypeAlcool>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
