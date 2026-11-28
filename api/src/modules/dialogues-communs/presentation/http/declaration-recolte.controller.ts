import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { DeclarationRecolte } from '../../domain/declaration-recolte';
import { DeclarationRecolteService } from '../../application/declaration-recolte.service';
import { DeclarationRecolteInputSchema } from '../schemas/declaration-recolte.schema';

/** /declaration_recolte : mêmes opérations que openapi.json. */
@Controller("declaration_recolte")
export class DeclarationRecolteController {
  constructor(private readonly service: DeclarationRecolteService) {}

  @Get()
  list(): Promise<DeclarationRecolte[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<DeclarationRecolte> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<DeclarationRecolte> {
    return this.service.create(parseOrBadRequest(DeclarationRecolteInputSchema, body) as Partial<DeclarationRecolte>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<DeclarationRecolte> {
    return this.service.update(id, parseOrBadRequest(DeclarationRecolteInputSchema, body) as Partial<DeclarationRecolte>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
