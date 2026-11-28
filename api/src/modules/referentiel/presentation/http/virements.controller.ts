import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { Virements } from '../../domain/virements';
import { VirementsService } from '../../application/virements.service';
import { VirementsInputSchema } from '../schemas/virements.schema';

/** /virements : mêmes opérations que openapi.json. */
@Controller("virements")
export class VirementsController {
  constructor(private readonly service: VirementsService) {}

  @Get()
  list(): Promise<Virements[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<Virements> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<Virements> {
    return this.service.create(parseOrBadRequest(VirementsInputSchema, body) as Partial<Virements>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<Virements> {
    return this.service.update(id, parseOrBadRequest(VirementsInputSchema, body) as Partial<Virements>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
