import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { Fournisseurs } from '../../domain/fournisseurs';
import { FournisseursService } from '../../application/fournisseurs.service';
import { FournisseursInputSchema } from '../schemas/fournisseurs.schema';

/** /fournisseurs : mêmes opérations que openapi.json. */
@Controller("fournisseurs")
export class FournisseursController {
  constructor(private readonly service: FournisseursService) {}

  @Get()
  list(): Promise<Fournisseurs[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<Fournisseurs> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<Fournisseurs> {
    return this.service.create(parseOrBadRequest(FournisseursInputSchema, body) as Partial<Fournisseurs>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<Fournisseurs> {
    return this.service.update(id, parseOrBadRequest(FournisseursInputSchema, body) as Partial<Fournisseurs>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
