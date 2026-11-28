import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { PrefacturesTvaDetail } from '../../domain/prefactures-tva-detail';
import { PrefacturesTvaDetailService } from '../../application/prefactures-tva-detail.service';
import { PrefacturesTvaDetailInputSchema } from '../schemas/prefactures-tva-detail.schema';

/** /prefactures_tva_detail : mêmes opérations que openapi.json. */
@Controller("prefactures_tva_detail")
export class PrefacturesTvaDetailController {
  constructor(private readonly service: PrefacturesTvaDetailService) {}

  @Get()
  list(): Promise<PrefacturesTvaDetail[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<PrefacturesTvaDetail> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<PrefacturesTvaDetail> {
    return this.service.create(parseOrBadRequest(PrefacturesTvaDetailInputSchema, body) as Partial<PrefacturesTvaDetail>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<PrefacturesTvaDetail> {
    return this.service.update(id, parseOrBadRequest(PrefacturesTvaDetailInputSchema, body) as Partial<PrefacturesTvaDetail>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
