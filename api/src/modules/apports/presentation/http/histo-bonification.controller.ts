import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { HistoBonification } from '../../domain/histo-bonification';
import { HistoBonificationService } from '../../application/histo-bonification.service';
import { HistoBonificationInputSchema } from '../schemas/histo-bonification.schema';

/** /histo_bonification : mêmes opérations que openapi.json. */
@Controller("histo_bonification")
export class HistoBonificationController {
  constructor(private readonly service: HistoBonificationService) {}

  @Get()
  list(): Promise<HistoBonification[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<HistoBonification> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<HistoBonification> {
    return this.service.create(parseOrBadRequest(HistoBonificationInputSchema, body) as Partial<HistoBonification>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<HistoBonification> {
    return this.service.update(id, parseOrBadRequest(HistoBonificationInputSchema, body) as Partial<HistoBonification>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
