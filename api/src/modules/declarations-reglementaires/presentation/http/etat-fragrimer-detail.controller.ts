import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { EtatFragrimerDetail } from '../../domain/etat-fragrimer-detail';
import { EtatFragrimerDetailService } from '../../application/etat-fragrimer-detail.service';
import { EtatFragrimerDetailInputSchema } from '../schemas/etat-fragrimer-detail.schema';

/** /etat_fragrimer_detail : mêmes opérations que openapi.json. */
@Controller("etat_fragrimer_detail")
export class EtatFragrimerDetailController {
  constructor(private readonly service: EtatFragrimerDetailService) {}

  @Get()
  list(): Promise<EtatFragrimerDetail[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<EtatFragrimerDetail> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<EtatFragrimerDetail> {
    return this.service.create(parseOrBadRequest(EtatFragrimerDetailInputSchema, body) as Partial<EtatFragrimerDetail>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<EtatFragrimerDetail> {
    return this.service.update(id, parseOrBadRequest(EtatFragrimerDetailInputSchema, body) as Partial<EtatFragrimerDetail>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
