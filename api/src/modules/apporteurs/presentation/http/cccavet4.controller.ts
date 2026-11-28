import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { Cccavet4 } from '../../domain/cccavet4';
import { Cccavet4Service } from '../../application/cccavet4.service';
import { Cccavet4InputSchema } from '../schemas/cccavet4.schema';

/** /cccavet4 : mêmes opérations que openapi.json. */
@Controller("cccavet4")
export class Cccavet4Controller {
  constructor(private readonly service: Cccavet4Service) {}

  @Get()
  list(): Promise<Cccavet4[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<Cccavet4> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<Cccavet4> {
    return this.service.create(parseOrBadRequest(Cccavet4InputSchema, body) as Partial<Cccavet4>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<Cccavet4> {
    return this.service.update(id, parseOrBadRequest(Cccavet4InputSchema, body) as Partial<Cccavet4>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
