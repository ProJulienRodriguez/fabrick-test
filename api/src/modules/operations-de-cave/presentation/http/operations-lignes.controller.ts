import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { OperationsLignes } from '../../domain/operations-lignes';
import { OperationsLignesService } from '../../application/operations-lignes.service';
import { OperationsLignesInputSchema } from '../schemas/operations-lignes.schema';

/** /operations_lignes : mêmes opérations que openapi.json. */
@Controller("operations_lignes")
export class OperationsLignesController {
  constructor(private readonly service: OperationsLignesService) {}

  @Get()
  list(): Promise<OperationsLignes[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<OperationsLignes> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<OperationsLignes> {
    return this.service.create(parseOrBadRequest(OperationsLignesInputSchema, body) as Partial<OperationsLignes>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<OperationsLignes> {
    return this.service.update(id, parseOrBadRequest(OperationsLignesInputSchema, body) as Partial<OperationsLignes>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
