import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { Contacts } from '../../domain/contacts';
import { ContactsService } from '../../application/contacts.service';
import { ContactsInputSchema } from '../schemas/contacts.schema';

/** /contacts : mêmes opérations que openapi.json. */
@Controller("contacts")
export class ContactsController {
  constructor(private readonly service: ContactsService) {}

  @Get()
  list(): Promise<Contacts[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<Contacts> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<Contacts> {
    return this.service.create(parseOrBadRequest(ContactsInputSchema, body) as Partial<Contacts>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<Contacts> {
    return this.service.update(id, parseOrBadRequest(ContactsInputSchema, body) as Partial<Contacts>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
