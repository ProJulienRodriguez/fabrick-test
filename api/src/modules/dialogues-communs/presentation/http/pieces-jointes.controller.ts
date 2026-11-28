import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { PiecesJointes } from '../../domain/pieces-jointes';
import { PiecesJointesService } from '../../application/pieces-jointes.service';
import { PiecesJointesInputSchema } from '../schemas/pieces-jointes.schema';

/** /pieces_jointes : mêmes opérations que openapi.json. */
@Controller("pieces_jointes")
export class PiecesJointesController {
  constructor(private readonly service: PiecesJointesService) {}

  @Get()
  list(): Promise<PiecesJointes[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<PiecesJointes> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<PiecesJointes> {
    return this.service.create(parseOrBadRequest(PiecesJointesInputSchema, body) as Partial<PiecesJointes>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<PiecesJointes> {
    return this.service.update(id, parseOrBadRequest(PiecesJointesInputSchema, body) as Partial<PiecesJointes>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
