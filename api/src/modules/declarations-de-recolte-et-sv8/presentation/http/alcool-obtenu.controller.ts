import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { AlcoolObtenu } from '../../domain/alcool-obtenu';
import { AlcoolObtenuService } from '../../application/alcool-obtenu.service';
import { AlcoolObtenuInputSchema } from '../schemas/alcool-obtenu.schema';

/** /alcool_obtenu : mêmes opérations que openapi.json. */
@Controller("alcool_obtenu")
export class AlcoolObtenuController {
  constructor(private readonly service: AlcoolObtenuService) {}

  @Get()
  list(): Promise<AlcoolObtenu[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<AlcoolObtenu> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<AlcoolObtenu> {
    return this.service.create(parseOrBadRequest(AlcoolObtenuInputSchema, body) as Partial<AlcoolObtenu>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<AlcoolObtenu> {
    return this.service.update(id, parseOrBadRequest(AlcoolObtenuInputSchema, body) as Partial<AlcoolObtenu>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
