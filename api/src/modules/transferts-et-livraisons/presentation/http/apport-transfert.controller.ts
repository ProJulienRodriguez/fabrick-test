import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { ApportTransfert } from '../../domain/apport-transfert';
import { ApportTransfertService } from '../../application/apport-transfert.service';
import { ApportTransfertInputSchema } from '../schemas/apport-transfert.schema';

/** /apport_transfert : mêmes opérations que openapi.json. */
@Controller("apport_transfert")
export class ApportTransfertController {
  constructor(private readonly service: ApportTransfertService) {}

  @Get()
  list(): Promise<ApportTransfert[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<ApportTransfert> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<ApportTransfert> {
    return this.service.create(parseOrBadRequest(ApportTransfertInputSchema, body) as Partial<ApportTransfert>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<ApportTransfert> {
    return this.service.update(id, parseOrBadRequest(ApportTransfertInputSchema, body) as Partial<ApportTransfert>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
