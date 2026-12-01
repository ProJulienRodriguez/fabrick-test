import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { EmailEditon } from '../../domain/email-editon';
import { EmailEditonService } from '../../application/email-editon.service';
import { EmailEditonInputSchema } from '../schemas/email-editon.schema';
import { RedactionEmailSchema } from '../schemas/redaction-email.schema';

/** /email_editon : mêmes opérations que openapi.json, plus « ecrire » (Préparation d'un E-Mail › Valider). */
@Controller("email_editon")
export class EmailEditonController {
  constructor(private readonly service: EmailEditonService) {}

  /** Ecrit_EmailEdition : modifie la ligne de même ReferenceEtat, ou la crée. */
  @Post('ecrire')
  @HttpCode(200)
  ecrire(@Body() body: unknown): Promise<EmailEditon> {
    return this.service.ecrire(parseOrBadRequest(RedactionEmailSchema, body));
  }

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
