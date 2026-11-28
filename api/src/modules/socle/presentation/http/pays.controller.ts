import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { Pays } from '../../domain/pays';
import { PaysService } from '../../application/pays.service';
import { PaysInputSchema } from '../schemas/pays.schema';

/** /pays : mêmes opérations que openapi.json. */
@Controller("pays")
export class PaysController {
  constructor(private readonly service: PaysService) {}

  @Get()
  list(): Promise<Pays[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<Pays> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<Pays> {
    return this.service.create(parseOrBadRequest(PaysInputSchema, body) as Partial<Pays>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<Pays> {
    return this.service.update(id, parseOrBadRequest(PaysInputSchema, body) as Partial<Pays>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
