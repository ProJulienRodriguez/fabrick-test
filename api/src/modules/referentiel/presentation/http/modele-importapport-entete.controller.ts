import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { ModeleImportapportEntete } from '../../domain/modele-importapport-entete';
import { ModeleImportapportEnteteService } from '../../application/modele-importapport-entete.service';
import { ModeleImportapportEnteteInputSchema } from '../schemas/modele-importapport-entete.schema';

/** /modele_importapport_entete : mêmes opérations que openapi.json. */
@Controller("modele_importapport_entete")
export class ModeleImportapportEnteteController {
  constructor(private readonly service: ModeleImportapportEnteteService) {}

  @Get()
  list(): Promise<ModeleImportapportEntete[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<ModeleImportapportEntete> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<ModeleImportapportEntete> {
    return this.service.create(parseOrBadRequest(ModeleImportapportEnteteInputSchema, body) as Partial<ModeleImportapportEntete>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<ModeleImportapportEntete> {
    return this.service.update(id, parseOrBadRequest(ModeleImportapportEnteteInputSchema, body) as Partial<ModeleImportapportEntete>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
