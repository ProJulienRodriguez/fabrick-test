import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { ApportFamille } from '../../domain/apport-famille';
import { ApportFamilleService } from '../../application/apport-famille.service';
import { ApportFamilleInputSchema } from '../schemas/apport-famille.schema';

/** /apport_famille : mêmes opérations que openapi.json. */
@Controller("apport_famille")
export class ApportFamilleController {
  constructor(private readonly service: ApportFamilleService) {}

  @Get()
  list(): Promise<ApportFamille[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<ApportFamille> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<ApportFamille> {
    return this.service.create(parseOrBadRequest(ApportFamilleInputSchema, body) as Partial<ApportFamille>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<ApportFamille> {
    return this.service.update(id, parseOrBadRequest(ApportFamilleInputSchema, body) as Partial<ApportFamille>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
