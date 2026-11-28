import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { UnitesStockages } from '../../domain/unites-stockages';
import { UnitesStockagesService } from '../../application/unites-stockages.service';
import { UnitesStockagesInputSchema } from '../schemas/unites-stockages.schema';

/** /unites_stockages : mêmes opérations que openapi.json. */
@Controller("unites_stockages")
export class UnitesStockagesController {
  constructor(private readonly service: UnitesStockagesService) {}

  @Get()
  list(): Promise<UnitesStockages[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<UnitesStockages> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<UnitesStockages> {
    return this.service.create(parseOrBadRequest(UnitesStockagesInputSchema, body) as Partial<UnitesStockages>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<UnitesStockages> {
    return this.service.update(id, parseOrBadRequest(UnitesStockagesInputSchema, body) as Partial<UnitesStockages>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
