import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { OperationsEntetesSupprimees } from '../../domain/operations-entetes-supprimees';
import { OperationsEntetesSupprimeesService } from '../../application/operations-entetes-supprimees.service';
import { OperationsEntetesSupprimeesInputSchema } from '../schemas/operations-entetes-supprimees.schema';

/** /operations_entetes_supprimees : mêmes opérations que openapi.json. */
@Controller("operations_entetes_supprimees")
export class OperationsEntetesSupprimeesController {
  constructor(private readonly service: OperationsEntetesSupprimeesService) {}

  @Get()
  list(): Promise<OperationsEntetesSupprimees[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<OperationsEntetesSupprimees> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<OperationsEntetesSupprimees> {
    return this.service.create(parseOrBadRequest(OperationsEntetesSupprimeesInputSchema, body) as Partial<OperationsEntetesSupprimees>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<OperationsEntetesSupprimees> {
    return this.service.update(id, parseOrBadRequest(OperationsEntetesSupprimeesInputSchema, body) as Partial<OperationsEntetesSupprimees>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
