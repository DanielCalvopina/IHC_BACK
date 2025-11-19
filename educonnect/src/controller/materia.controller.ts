// src/controller/materia.controller.ts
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
import { MateriaService } from '../service/materia.service';
import { MateriaDto } from '../dto/materia.dto';
import { UpdateMateriaDto } from '../dto/update-materia.dto';
import { Materia } from '../entity/Materia';

@Controller('materia')
export class MateriaController {
  constructor(private readonly materiaService: MateriaService) {}

  // Mapper: Entity -> DTO
  private toDto(materia: Materia): MateriaDto {
    return {
      descripcion: materia.mtDesc,
      // si luego agregas id al DTO, aquí lo mapeas también
      // id: materia.mtId,
    };
  }

  @Post()
  async create(@Body() data: MateriaDto): Promise<MateriaDto> {
    const materia = await this.materiaService.create(data);
    return this.toDto(materia);
  }

  @Get()
  async findAll(): Promise<MateriaDto[]> {
    const materias = await this.materiaService.findAll();
    return materias.map((m) => this.toDto(m));
  }

  @Get(':id')
  async findOne(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<MateriaDto> {
    const materia = await this.materiaService.findOne(id);
    return this.toDto(materia);
  }

  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: UpdateMateriaDto,
  ): Promise<MateriaDto> {
    const materia = await this.materiaService.update(id, data);
    return this.toDto(materia);
  }

  @Delete(':id')
  async remove(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<{ ok: boolean }> {
    await this.materiaService.remove(id);
    return { ok: true };
  }
}
