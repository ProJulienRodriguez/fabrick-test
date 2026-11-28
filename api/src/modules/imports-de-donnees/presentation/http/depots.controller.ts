import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { Depots } from '../../domain/depots';
import { DepotsService } from '../../application/depots.service';
import { DepotsInputSchema } from '../schemas/depots.schema';

/** /depots : mêmes opérations que openapi.json. */
@Controller("depots")
export class DepotsController {
  constructor(private readonly service: DepotsService) {}

  @Get()
  list(): Promise<Depots[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<Depots> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<Depots> {
    return this.service.create(parseOrBadRequest(DepotsInputSchema, body) as Partial<Depots>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<Depots> {
    return this.service.update(id, parseOrBadRequest(DepotsInputSchema, body) as Partial<Depots>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
