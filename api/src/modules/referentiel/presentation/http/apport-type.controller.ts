import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { ApportType } from '../../domain/apport-type';
import { ApportTypeService } from '../../application/apport-type.service';
import { ApportTypeInputSchema } from '../schemas/apport-type.schema';

/** /apport_type : mêmes opérations que openapi.json. */
@Controller("apport_type")
export class ApportTypeController {
  constructor(private readonly service: ApportTypeService) {}

  @Get()
  list(): Promise<ApportType[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<ApportType> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<ApportType> {
    return this.service.create(parseOrBadRequest(ApportTypeInputSchema, body) as Partial<ApportType>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<ApportType> {
    return this.service.update(id, parseOrBadRequest(ApportTypeInputSchema, body) as Partial<ApportType>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
