import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { DistillerieApporteuse } from '../../domain/distillerie-apporteuse';
import { DistillerieApporteuseService } from '../../application/distillerie-apporteuse.service';
import { DistillerieApporteuseInputSchema } from '../schemas/distillerie-apporteuse.schema';

/** /distillerie_apporteuse : mêmes opérations que openapi.json. */
@Controller("distillerie_apporteuse")
export class DistillerieApporteuseController {
  constructor(private readonly service: DistillerieApporteuseService) {}

  @Get()
  list(): Promise<DistillerieApporteuse[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<DistillerieApporteuse> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<DistillerieApporteuse> {
    return this.service.create(parseOrBadRequest(DistillerieApporteuseInputSchema, body) as Partial<DistillerieApporteuse>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<DistillerieApporteuse> {
    return this.service.update(id, parseOrBadRequest(DistillerieApporteuseInputSchema, body) as Partial<DistillerieApporteuse>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
