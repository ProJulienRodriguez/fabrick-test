import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { Messageseditions } from '../../domain/messageseditions';
import { MessageseditionsService } from '../../application/messageseditions.service';
import { MessageseditionsInputSchema } from '../schemas/messageseditions.schema';

/** /messageseditions : mêmes opérations que openapi.json. */
@Controller("messageseditions")
export class MessageseditionsController {
  constructor(private readonly service: MessageseditionsService) {}

  @Get()
  list(): Promise<Messageseditions[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<Messageseditions> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<Messageseditions> {
    return this.service.create(parseOrBadRequest(MessageseditionsInputSchema, body) as Partial<Messageseditions>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<Messageseditions> {
    return this.service.update(id, parseOrBadRequest(MessageseditionsInputSchema, body) as Partial<Messageseditions>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
