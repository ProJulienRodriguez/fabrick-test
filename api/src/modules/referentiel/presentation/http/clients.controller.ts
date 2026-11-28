import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { Clients } from '../../domain/clients';
import { ClientsService } from '../../application/clients.service';
import { ClientsInputSchema } from '../schemas/clients.schema';

/** /clients : mêmes opérations que openapi.json. */
@Controller("clients")
export class ClientsController {
  constructor(private readonly service: ClientsService) {}

  @Get()
  list(): Promise<Clients[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<Clients> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<Clients> {
    return this.service.create(parseOrBadRequest(ClientsInputSchema, body) as Partial<Clients>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<Clients> {
    return this.service.update(id, parseOrBadRequest(ClientsInputSchema, body) as Partial<Clients>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
