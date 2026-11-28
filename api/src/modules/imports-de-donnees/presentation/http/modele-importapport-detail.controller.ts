import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { ModeleImportapportDetail } from '../../domain/modele-importapport-detail';
import { ModeleImportapportDetailService } from '../../application/modele-importapport-detail.service';
import { ModeleImportapportDetailInputSchema } from '../schemas/modele-importapport-detail.schema';

/** /modele_importapport_detail : mêmes opérations que openapi.json. */
@Controller("modele_importapport_detail")
export class ModeleImportapportDetailController {
  constructor(private readonly service: ModeleImportapportDetailService) {}

  @Get()
  list(): Promise<ModeleImportapportDetail[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<ModeleImportapportDetail> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<ModeleImportapportDetail> {
    return this.service.create(parseOrBadRequest(ModeleImportapportDetailInputSchema, body) as Partial<ModeleImportapportDetail>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<ModeleImportapportDetail> {
    return this.service.update(id, parseOrBadRequest(ModeleImportapportDetailInputSchema, body) as Partial<ModeleImportapportDetail>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
