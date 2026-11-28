import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { RacineComptable } from '../../domain/racine-comptable';
import { RacineComptableService } from '../../application/racine-comptable.service';
import { RacineComptableInputSchema } from '../schemas/racine-comptable.schema';

/** /racine_comptable : mêmes opérations que openapi.json. */
@Controller("racine_comptable")
export class RacineComptableController {
  constructor(private readonly service: RacineComptableService) {}

  @Get()
  list(): Promise<RacineComptable[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<RacineComptable> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<RacineComptable> {
    return this.service.create(parseOrBadRequest(RacineComptableInputSchema, body) as Partial<RacineComptable>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<RacineComptable> {
    return this.service.update(id, parseOrBadRequest(RacineComptableInputSchema, body) as Partial<RacineComptable>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
