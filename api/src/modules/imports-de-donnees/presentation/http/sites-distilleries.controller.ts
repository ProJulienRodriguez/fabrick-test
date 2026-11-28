import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { SitesDistilleries } from '../../domain/sites-distilleries';
import { SitesDistilleriesService } from '../../application/sites-distilleries.service';
import { SitesDistilleriesInputSchema } from '../schemas/sites-distilleries.schema';

/** /sites_distilleries : mêmes opérations que openapi.json. */
@Controller("sites_distilleries")
export class SitesDistilleriesController {
  constructor(private readonly service: SitesDistilleriesService) {}

  @Get()
  list(): Promise<SitesDistilleries[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<SitesDistilleries> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<SitesDistilleries> {
    return this.service.create(parseOrBadRequest(SitesDistilleriesInputSchema, body) as Partial<SitesDistilleries>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<SitesDistilleries> {
    return this.service.update(id, parseOrBadRequest(SitesDistilleriesInputSchema, body) as Partial<SitesDistilleries>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
