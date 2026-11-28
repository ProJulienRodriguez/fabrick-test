import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { Banques } from '../../domain/banques';
import { BanquesService } from '../../application/banques.service';
import { BanquesInputSchema } from '../schemas/banques.schema';

/** /banques : mêmes opérations que openapi.json. */
@Controller("banques")
export class BanquesController {
  constructor(private readonly service: BanquesService) {}

  @Get()
  list(): Promise<Banques[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<Banques> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<Banques> {
    return this.service.create(parseOrBadRequest(BanquesInputSchema, body) as Partial<Banques>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<Banques> {
    return this.service.update(id, parseOrBadRequest(BanquesInputSchema, body) as Partial<Banques>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
