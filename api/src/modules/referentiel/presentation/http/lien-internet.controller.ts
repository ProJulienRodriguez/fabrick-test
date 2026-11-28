import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { LienInternet } from '../../domain/lien-internet';
import { LienInternetService } from '../../application/lien-internet.service';
import { LienInternetInputSchema } from '../schemas/lien-internet.schema';

/** /lien_internet : mêmes opérations que openapi.json. */
@Controller("lien_internet")
export class LienInternetController {
  constructor(private readonly service: LienInternetService) {}

  @Get()
  list(): Promise<LienInternet[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<LienInternet> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<LienInternet> {
    return this.service.create(parseOrBadRequest(LienInternetInputSchema, body) as Partial<LienInternet>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<LienInternet> {
    return this.service.update(id, parseOrBadRequest(LienInternetInputSchema, body) as Partial<LienInternet>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
