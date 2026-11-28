import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { Compteurs } from '../../domain/compteurs';
import { CompteursService } from '../../application/compteurs.service';
import { CompteursInputSchema } from '../schemas/compteurs.schema';

/** /compteurs : mêmes opérations que openapi.json. */
@Controller("compteurs")
export class CompteursController {
  constructor(private readonly service: CompteursService) {}

  @Get()
  list(): Promise<Compteurs[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<Compteurs> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<Compteurs> {
    return this.service.create(parseOrBadRequest(CompteursInputSchema, body) as Partial<Compteurs>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<Compteurs> {
    return this.service.update(id, parseOrBadRequest(CompteursInputSchema, body) as Partial<Compteurs>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
