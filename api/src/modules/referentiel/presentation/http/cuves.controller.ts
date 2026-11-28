import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { Cuves } from '../../domain/cuves';
import { CuvesService } from '../../application/cuves.service';
import { CuvesInputSchema } from '../schemas/cuves.schema';

/** /cuves : mêmes opérations que openapi.json. */
@Controller("cuves")
export class CuvesController {
  constructor(private readonly service: CuvesService) {}

  @Get()
  list(): Promise<Cuves[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<Cuves> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<Cuves> {
    return this.service.create(parseOrBadRequest(CuvesInputSchema, body) as Partial<Cuves>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<Cuves> {
    return this.service.update(id, parseOrBadRequest(CuvesInputSchema, body) as Partial<Cuves>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
