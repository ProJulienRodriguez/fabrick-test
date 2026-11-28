import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { TvaTaux } from '../../domain/tva-taux';
import { TvaTauxService } from '../../application/tva-taux.service';
import { TvaTauxInputSchema } from '../schemas/tva-taux.schema';

/** /tva_taux : mêmes opérations que openapi.json. */
@Controller("tva_taux")
export class TvaTauxController {
  constructor(private readonly service: TvaTauxService) {}

  @Get()
  list(): Promise<TvaTaux[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<TvaTaux> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<TvaTaux> {
    return this.service.create(parseOrBadRequest(TvaTauxInputSchema, body) as Partial<TvaTaux>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<TvaTaux> {
    return this.service.update(id, parseOrBadRequest(TvaTauxInputSchema, body) as Partial<TvaTaux>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
