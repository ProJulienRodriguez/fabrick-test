import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { EmailingDetailContacts } from '../../domain/emailing-detail-contacts';
import { EmailingDetailContactsService } from '../../application/emailing-detail-contacts.service';
import { EmailingDetailContactsInputSchema } from '../schemas/emailing-detail-contacts.schema';

/** /emailing_detail_contacts : mêmes opérations que openapi.json. */
@Controller("emailing_detail_contacts")
export class EmailingDetailContactsController {
  constructor(private readonly service: EmailingDetailContactsService) {}

  @Get()
  list(): Promise<EmailingDetailContacts[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<EmailingDetailContacts> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<EmailingDetailContacts> {
    return this.service.create(parseOrBadRequest(EmailingDetailContactsInputSchema, body) as Partial<EmailingDetailContacts>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<EmailingDetailContacts> {
    return this.service.update(id, parseOrBadRequest(EmailingDetailContactsInputSchema, body) as Partial<EmailingDetailContacts>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
