import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put, Query } from '@nestjs/common';
import { lireLecture, type Page } from '../../../../core/persistence/lecture';
import { parseOrBadRequest } from '../../../../core/validation';
import type { EmailingDetail } from '../../domain/emailing-detail';
import { EmailingDetailService } from '../../application/emailing-detail.service';
import { EmailingDetailInputSchema } from '../schemas/emailing-detail.schema';

/** /emailing_detail : mêmes opérations que openapi.json. */
@Controller("emailing_detail")
export class EmailingDetailController {
  constructor(private readonly service: EmailingDetailService) {}

  @Get()
  list(): Promise<EmailingDetail[]> {
    return this.service.list();
  }

  /** Lignes d'un courriel, paginées (?IDEMAILING_ENTETE=…&ENVOIPARCOURRIER=false) ; déclarée avant « :id ». */
  @Get('page')
  page(@Query() query: unknown): Promise<Page<EmailingDetail>> {
    return this.service.page(lireLecture(query, Object.keys(EmailingDetailInputSchema.shape)));
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<EmailingDetail> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<EmailingDetail> {
    return this.service.create(parseOrBadRequest(EmailingDetailInputSchema, body) as Partial<EmailingDetail>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<EmailingDetail> {
    return this.service.update(id, parseOrBadRequest(EmailingDetailInputSchema, body) as Partial<EmailingDetail>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
