import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { ContactFonction } from '../../domain/contact-fonction';
import { ContactFonctionService } from '../../application/contact-fonction.service';
import { ContactFonctionInputSchema } from '../schemas/contact-fonction.schema';

/** /contact_fonction : mêmes opérations que openapi.json. */
@Controller("contact_fonction")
export class ContactFonctionController {
  constructor(private readonly service: ContactFonctionService) {}

  @Get()
  list(): Promise<ContactFonction[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<ContactFonction> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<ContactFonction> {
    return this.service.create(parseOrBadRequest(ContactFonctionInputSchema, body) as Partial<ContactFonction>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<ContactFonction> {
    return this.service.update(id, parseOrBadRequest(ContactFonctionInputSchema, body) as Partial<ContactFonction>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
