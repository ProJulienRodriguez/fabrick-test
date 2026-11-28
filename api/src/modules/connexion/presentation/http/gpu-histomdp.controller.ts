import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from '@nestjs/common';
import { parseOrBadRequest } from '../../../../core/validation';
import type { GpuHistoMdp } from '../../domain/gpu-histomdp';
import { GpuHistoMdpService } from '../../application/gpu-histomdp.service';
import { GpuHistoMdpInputSchema } from '../schemas/gpu-histomdp.schema';

/** /gpu_histomdp : mêmes opérations que openapi.json. */
@Controller("gpu_histomdp")
export class GpuHistoMdpController {
  constructor(private readonly service: GpuHistoMdpService) {}

  @Get()
  list(): Promise<GpuHistoMdp[]> {
    return this.service.list();
  }

  @Get(':id')
  get(@Param('id') id: string): Promise<GpuHistoMdp> {
    return this.service.get(id);
  }

  @Post()
  create(@Body() body: unknown): Promise<GpuHistoMdp> {
    return this.service.create(parseOrBadRequest(GpuHistoMdpInputSchema, body) as Partial<GpuHistoMdp>);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: unknown): Promise<GpuHistoMdp> {
    return this.service.update(id, parseOrBadRequest(GpuHistoMdpInputSchema, body) as Partial<GpuHistoMdp>);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
