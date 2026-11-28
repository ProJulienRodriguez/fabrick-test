import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { ApportTransfertRepartition } from '../../domain/apport-transfert-repartition';
import { ApportTransfertRepartitionService } from '../../application/apport-transfert-repartition.service';
import { ApportTransfertRepartitionInputSchema } from '../schemas/apport-transfert-repartition.schema';

/** /apport_transfert_repartition : mêmes opérations que openapi.json. */
@Controller("apport_transfert_repartition")
export class ApportTransfertRepartitionController {
  constructor(private readonly service: ApportTransfertRepartitionService) {}

  @Get()
  list(): Promise<ApportTransfertRepartition[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<ApportTransfertRepartition> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<ApportTransfertRepartition> {
    return this.service.create(parseOrBadRequest(ApportTransfertRepartitionInputSchema, body) as Partial<ApportTransfertRepartition>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<ApportTransfertRepartition> {
    return this.service.update(id, parseOrBadRequest(ApportTransfertRepartitionInputSchema, body) as Partial<ApportTransfertRepartition>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
