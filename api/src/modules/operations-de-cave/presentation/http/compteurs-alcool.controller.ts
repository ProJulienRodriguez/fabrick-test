import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { CompteursAlcool } from '../../domain/compteurs-alcool';
import { CompteursAlcoolService } from '../../application/compteurs-alcool.service';
import { CompteursAlcoolInputSchema } from '../schemas/compteurs-alcool.schema';

/** /compteurs_alcool : mêmes opérations que openapi.json. */
@Controller("compteurs_alcool")
export class CompteursAlcoolController {
  constructor(private readonly service: CompteursAlcoolService) {}

  @Get()
  list(): Promise<CompteursAlcool[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<CompteursAlcool> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<CompteursAlcool> {
    return this.service.create(parseOrBadRequest(CompteursAlcoolInputSchema, body) as Partial<CompteursAlcool>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<CompteursAlcool> {
    return this.service.update(id, parseOrBadRequest(CompteursAlcoolInputSchema, body) as Partial<CompteursAlcool>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
