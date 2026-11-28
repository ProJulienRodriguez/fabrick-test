import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { TexteCourrier } from '../../domain/texte-courrier';
import { TexteCourrierService } from '../../application/texte-courrier.service';
import { TexteCourrierInputSchema } from '../schemas/texte-courrier.schema';

/** /texte_courrier : mêmes opérations que openapi.json. */
@Controller("texte_courrier")
export class TexteCourrierController {
  constructor(private readonly service: TexteCourrierService) {}

  @Get()
  list(): Promise<TexteCourrier[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<TexteCourrier> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<TexteCourrier> {
    return this.service.create(parseOrBadRequest(TexteCourrierInputSchema, body) as Partial<TexteCourrier>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<TexteCourrier> {
    return this.service.update(id, parseOrBadRequest(TexteCourrierInputSchema, body) as Partial<TexteCourrier>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
