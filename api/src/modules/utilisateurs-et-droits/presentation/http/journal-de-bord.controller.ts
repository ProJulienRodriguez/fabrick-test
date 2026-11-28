import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { JournalDeBord } from '../../domain/journal-de-bord';
import { JournalDeBordService } from '../../application/journal-de-bord.service';
import { JournalDeBordInputSchema } from '../schemas/journal-de-bord.schema';

/** /journal_de_bord : mêmes opérations que openapi.json. */
@Controller("journal_de_bord")
export class JournalDeBordController {
  constructor(private readonly service: JournalDeBordService) {}

  @Get()
  list(): Promise<JournalDeBord[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<JournalDeBord> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<JournalDeBord> {
    return this.service.create(parseOrBadRequest(JournalDeBordInputSchema, body) as Partial<JournalDeBord>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<JournalDeBord> {
    return this.service.update(id, parseOrBadRequest(JournalDeBordInputSchema, body) as Partial<JournalDeBord>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
