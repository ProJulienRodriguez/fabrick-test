import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { EmailEditon } from '../../domain/email-editon';
import { EmailEditonService } from '../../application/email-editon.service';
import { EmailEditonInputSchema } from '../schemas/email-editon.schema';

/** /email_editon : mêmes opérations que openapi.json. */
@Controller("email_editon")
export class EmailEditonController {
  constructor(private readonly service: EmailEditonService) {}

  @Get()
  list(): Promise<EmailEditon[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<EmailEditon> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<EmailEditon> {
    return this.service.create(parseOrBadRequest(EmailEditonInputSchema, body) as Partial<EmailEditon>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<EmailEditon> {
    return this.service.update(id, parseOrBadRequest(EmailEditonInputSchema, body) as Partial<EmailEditon>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
