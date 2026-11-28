import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { OperationsLignesSupprimees } from '../../domain/operations-lignes-supprimees';
import { OperationsLignesSupprimeesService } from '../../application/operations-lignes-supprimees.service';
import { OperationsLignesSupprimeesInputSchema } from '../schemas/operations-lignes-supprimees.schema';

/** /operations_lignes_supprimees : mêmes opérations que openapi.json. */
@Controller("operations_lignes_supprimees")
export class OperationsLignesSupprimeesController {
  constructor(private readonly service: OperationsLignesSupprimeesService) {}

  @Get()
  list(): Promise<OperationsLignesSupprimees[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<OperationsLignesSupprimees> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<OperationsLignesSupprimees> {
    return this.service.create(parseOrBadRequest(OperationsLignesSupprimeesInputSchema, body) as Partial<OperationsLignesSupprimees>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<OperationsLignesSupprimees> {
    return this.service.update(id, parseOrBadRequest(OperationsLignesSupprimeesInputSchema, body) as Partial<OperationsLignesSupprimees>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
