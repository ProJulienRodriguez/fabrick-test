import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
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
