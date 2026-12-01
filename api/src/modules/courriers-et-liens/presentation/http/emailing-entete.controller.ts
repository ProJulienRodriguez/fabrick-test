import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put, Query } from '@nestjs/common';
import { lireLecture, type Page } from '../../../../core/persistence/lecture';
import { parseOrBadRequest } from '../../../../core/validation';
import type { EmailingEntete } from '../../domain/emailing-entete';
import { EmailingEnteteService } from '../../application/emailing-entete.service';
import { EmailingEnteteInputSchema } from '../schemas/emailing-entete.schema';

/** /emailing_entete : mêmes opérations que openapi.json. */
@Controller("emailing_entete")
export class EmailingEnteteController {
  constructor(private readonly service: EmailingEnteteService) {}

  @Get()
  list(): Promise<EmailingEntete[]> {
    return this.service.list();
  }

  /** Liste des envois de courriels, paginée (déclarée avant « :id »). */
  @Get('page')
  page(@Query() query: unknown): Promise<Page<EmailingEntete>> {
    return this.service.page(lireLecture(query, Object.keys(EmailingEnteteInputSchema.shape)));
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<EmailingEntete> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<EmailingEntete> {
    return this.service.create(parseOrBadRequest(EmailingEnteteInputSchema, body) as Partial<EmailingEntete>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<EmailingEntete> {
    return this.service.update(id, parseOrBadRequest(EmailingEnteteInputSchema, body) as Partial<EmailingEntete>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
