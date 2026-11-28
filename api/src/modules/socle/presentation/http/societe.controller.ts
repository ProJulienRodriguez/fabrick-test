import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { Societe } from '../../domain/societe';
import { SocieteService } from '../../application/societe.service';
import { SocieteInputSchema } from '../schemas/societe.schema';

/** /societe : mêmes opérations que openapi.json. */
@Controller("societe")
export class SocieteController {
  constructor(private readonly service: SocieteService) {}

  @Get()
  list(): Promise<Societe[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<Societe> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<Societe> {
    return this.service.create(parseOrBadRequest(SocieteInputSchema, body) as Partial<Societe>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<Societe> {
    return this.service.update(id, parseOrBadRequest(SocieteInputSchema, body) as Partial<Societe>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
