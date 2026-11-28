import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { ApporteursContacts } from '../../domain/apporteurs-contacts';
import { ApporteursContactsService } from '../../application/apporteurs-contacts.service';
import { ApporteursContactsInputSchema } from '../schemas/apporteurs-contacts.schema';

/** /apporteurs_contacts : mêmes opérations que openapi.json. */
@Controller("apporteurs_contacts")
export class ApporteursContactsController {
  constructor(private readonly service: ApporteursContactsService) {}

  @Get()
  list(): Promise<ApporteursContacts[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<ApporteursContacts> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<ApporteursContacts> {
    return this.service.create(parseOrBadRequest(ApporteursContactsInputSchema, body) as Partial<ApporteursContacts>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<ApporteursContacts> {
    return this.service.update(id, parseOrBadRequest(ApporteursContactsInputSchema, body) as Partial<ApporteursContacts>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
