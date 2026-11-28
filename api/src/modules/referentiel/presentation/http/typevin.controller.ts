import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { Typevin } from '../../domain/typevin';
import { TypevinService } from '../../application/typevin.service';
import { TypevinInputSchema } from '../schemas/typevin.schema';

/** /typevin : mêmes opérations que openapi.json. */
@Controller("typevin")
export class TypevinController {
  constructor(private readonly service: TypevinService) {}

  @Get()
  list(): Promise<Typevin[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<Typevin> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<Typevin> {
    return this.service.create(parseOrBadRequest(TypevinInputSchema, body) as Partial<Typevin>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<Typevin> {
    return this.service.update(id, parseOrBadRequest(TypevinInputSchema, body) as Partial<Typevin>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
