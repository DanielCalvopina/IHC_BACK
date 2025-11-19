// src/controller/ano-lectivo.controller.ts
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  ParseIntPipe,
} from '@nestjs/common';
import { AnoLectivoService } from '../service/ano-lectivo.service';
import { AnoLectivoDto } from '../dto/ano-lectivo.dto';
import { UpdateAnoLectivoDto } from '../dto/update-ano-lectivo.dto';
import { AnLec } from '../entity/AnLec';

@Controller('ano-lectivo')
export class AnoLectivoController {
  constructor(
    private readonly anoLectivoService: AnoLectivoService,
  ) {}

  // Mapper: Entity -> DTO
  private toDto(anLec: AnLec): AnoLectivoDto {
    return {
      descripcion: anLec.anLdDesc,
      // si quieres luego incluir el id en el DTO, aquí lo agregas
      // id: anLec.anLdId,
    };
  }

  @Post()
  async create(@Body() data: AnoLectivoDto): Promise<AnoLectivoDto> {
    const anLec = await this.anoLectivoService.create(data);
    return this.toDto(anLec);
  }

  @Get()
  async findAll(): Promise<AnoLectivoDto[]> {
    const anLecs = await this.anoLectivoService.findAll();
    return anLecs.map((a) => this.toDto(a));
  }

  @Get(':id')
  async findOne(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<AnoLectivoDto> {
    const anLec = await this.anoLectivoService.findOne(id);
    return this.toDto(anLec);
  }

  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: UpdateAnoLectivoDto,
  ): Promise<AnoLectivoDto> {
    const anLec = await this.anoLectivoService.update(id, data);
    return this.toDto(anLec);
  }

  @Delete(':id')
  async remove(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<{ ok: boolean }> {
    await this.anoLectivoService.remove(id);
    return { ok: true };
  }
}
