import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { Sv8Volume } from '../../domain/sv8-volume';
import { Sv8VolumeService } from '../../application/sv8-volume.service';
import { Sv8VolumeInputSchema } from '../schemas/sv8-volume.schema';

/** /sv8_volume : mêmes opérations que openapi.json. */
@Controller("sv8_volume")
export class Sv8VolumeController {
  constructor(private readonly service: Sv8VolumeService) {}

  @Get()
  list(): Promise<Sv8Volume[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<Sv8Volume> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<Sv8Volume> {
    return this.service.create(parseOrBadRequest(Sv8VolumeInputSchema, body) as Partial<Sv8Volume>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<Sv8Volume> {
    return this.service.update(id, parseOrBadRequest(Sv8VolumeInputSchema, body) as Partial<Sv8Volume>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
