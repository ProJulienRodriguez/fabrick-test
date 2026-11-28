import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { NomenclatureCee } from '../../domain/nomenclature-cee';
import { NomenclatureCeeService } from '../../application/nomenclature-cee.service';
import { NomenclatureCeeInputSchema } from '../schemas/nomenclature-cee.schema';

/** /nomenclature_cee : mêmes opérations que openapi.json. */
@Controller("nomenclature_cee")
export class NomenclatureCeeController {
  constructor(private readonly service: NomenclatureCeeService) {}

  @Get()
  list(): Promise<NomenclatureCee[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<NomenclatureCee> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<NomenclatureCee> {
    return this.service.create(parseOrBadRequest(NomenclatureCeeInputSchema, body) as Partial<NomenclatureCee>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<NomenclatureCee> {
    return this.service.update(id, parseOrBadRequest(NomenclatureCeeInputSchema, body) as Partial<NomenclatureCee>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
