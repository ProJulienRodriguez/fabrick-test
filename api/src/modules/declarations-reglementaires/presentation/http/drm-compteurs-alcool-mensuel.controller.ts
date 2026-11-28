import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { DrmCompteursAlcoolMensuel } from '../../domain/drm-compteurs-alcool-mensuel';
import { DrmCompteursAlcoolMensuelService } from '../../application/drm-compteurs-alcool-mensuel.service';
import { DrmCompteursAlcoolMensuelInputSchema } from '../schemas/drm-compteurs-alcool-mensuel.schema';

/** /drm_compteurs_alcool_mensuel : mêmes opérations que openapi.json. */
@Controller("drm_compteurs_alcool_mensuel")
export class DrmCompteursAlcoolMensuelController {
  constructor(private readonly service: DrmCompteursAlcoolMensuelService) {}

  @Get()
  list(): Promise<DrmCompteursAlcoolMensuel[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<DrmCompteursAlcoolMensuel> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<DrmCompteursAlcoolMensuel> {
    return this.service.create(parseOrBadRequest(DrmCompteursAlcoolMensuelInputSchema, body) as Partial<DrmCompteursAlcoolMensuel>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<DrmCompteursAlcoolMensuel> {
    return this.service.update(id, parseOrBadRequest(DrmCompteursAlcoolMensuelInputSchema, body) as Partial<DrmCompteursAlcoolMensuel>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
