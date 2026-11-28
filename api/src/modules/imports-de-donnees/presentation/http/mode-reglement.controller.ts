import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { ModeReglement } from '../../domain/mode-reglement';
import { ModeReglementService } from '../../application/mode-reglement.service';
import { ModeReglementInputSchema } from '../schemas/mode-reglement.schema';

/** /mode_reglement : mêmes opérations que openapi.json. */
@Controller("mode_reglement")
export class ModeReglementController {
  constructor(private readonly service: ModeReglementService) {}

  @Get()
  list(): Promise<ModeReglement[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<ModeReglement> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<ModeReglement> {
    return this.service.create(parseOrBadRequest(ModeReglementInputSchema, body) as Partial<ModeReglement>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<ModeReglement> {
    return this.service.update(id, parseOrBadRequest(ModeReglementInputSchema, body) as Partial<ModeReglement>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
