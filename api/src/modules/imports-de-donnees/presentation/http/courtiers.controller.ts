import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { Courtiers } from '../../domain/courtiers';
import { CourtiersService } from '../../application/courtiers.service';
import { CourtiersInputSchema } from '../schemas/courtiers.schema';

/** /courtiers : mêmes opérations que openapi.json. */
@Controller("courtiers")
export class CourtiersController {
  constructor(private readonly service: CourtiersService) {}

  @Get()
  list(): Promise<Courtiers[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<Courtiers> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<Courtiers> {
    return this.service.create(parseOrBadRequest(CourtiersInputSchema, body) as Partial<Courtiers>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<Courtiers> {
    return this.service.update(id, parseOrBadRequest(CourtiersInputSchema, body) as Partial<Courtiers>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
