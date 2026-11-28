import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { Apports } from '../../domain/apports';
import { ApportsService } from '../../application/apports.service';
import { ApportsInputSchema } from '../schemas/apports.schema';

/** /apports : mêmes opérations que openapi.json. */
@Controller("apports")
export class ApportsController {
  constructor(private readonly service: ApportsService) {}

  @Get()
  list(): Promise<Apports[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<Apports> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<Apports> {
    return this.service.create(parseOrBadRequest(ApportsInputSchema, body) as Partial<Apports>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<Apports> {
    return this.service.update(id, parseOrBadRequest(ApportsInputSchema, body) as Partial<Apports>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
