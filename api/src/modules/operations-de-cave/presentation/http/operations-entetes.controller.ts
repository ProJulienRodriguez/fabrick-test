import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { OperationsEntetes } from '../../domain/operations-entetes';
import { OperationsEntetesService } from '../../application/operations-entetes.service';
import { OperationsEntetesInputSchema } from '../schemas/operations-entetes.schema';

/** /operations_entetes : mêmes opérations que openapi.json. */
@Controller("operations_entetes")
export class OperationsEntetesController {
  constructor(private readonly service: OperationsEntetesService) {}

  @Get()
  list(): Promise<OperationsEntetes[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<OperationsEntetes> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<OperationsEntetes> {
    return this.service.create(parseOrBadRequest(OperationsEntetesInputSchema, body) as Partial<OperationsEntetes>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<OperationsEntetes> {
    return this.service.update(id, parseOrBadRequest(OperationsEntetesInputSchema, body) as Partial<OperationsEntetes>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
