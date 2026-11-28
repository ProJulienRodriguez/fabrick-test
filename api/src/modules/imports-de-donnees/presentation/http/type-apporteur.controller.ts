import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { TypeApporteur } from '../../domain/type-apporteur';
import { TypeApporteurService } from '../../application/type-apporteur.service';
import { TypeApporteurInputSchema } from '../schemas/type-apporteur.schema';

/** /type_apporteur : mêmes opérations que openapi.json. */
@Controller("type_apporteur")
export class TypeApporteurController {
  constructor(private readonly service: TypeApporteurService) {}

  @Get()
  list(): Promise<TypeApporteur[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<TypeApporteur> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<TypeApporteur> {
    return this.service.create(parseOrBadRequest(TypeApporteurInputSchema, body) as Partial<TypeApporteur>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<TypeApporteur> {
    return this.service.update(id, parseOrBadRequest(TypeApporteurInputSchema, body) as Partial<TypeApporteur>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
