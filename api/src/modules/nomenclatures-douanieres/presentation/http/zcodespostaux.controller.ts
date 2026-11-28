import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { Zcodespostaux } from '../../domain/zcodespostaux';
import { ZcodespostauxService } from '../../application/zcodespostaux.service';
import { ZcodespostauxInputSchema } from '../schemas/zcodespostaux.schema';

/** /zcodespostaux : mêmes opérations que openapi.json. */
@Controller("zcodespostaux")
export class ZcodespostauxController {
  constructor(private readonly service: ZcodespostauxService) {}

  @Get()
  list(): Promise<Zcodespostaux[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<Zcodespostaux> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<Zcodespostaux> {
    return this.service.create(parseOrBadRequest(ZcodespostauxInputSchema, body) as Partial<Zcodespostaux>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<Zcodespostaux> {
    return this.service.update(id, parseOrBadRequest(ZcodespostauxInputSchema, body) as Partial<Zcodespostaux>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
