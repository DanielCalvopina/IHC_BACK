// src/controller/profesor.controller.ts
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { ProfesorService } from '../service/profesor.service';
import { ProfesorDto } from '../dto/profesores.dto';
import { UpdateProfesorDto } from '../dto/update-profesor.dto';
import { Profesor } from '../entity/Profesor';

@Controller('profesor')
export class ProfesorController {
  constructor(private readonly profesorService: ProfesorService) {}

  // Mapper: Entity -> DTO
  private toDto(profesor: Profesor): ProfesorDto {
    return {
      id: profesor.prfCed,
      nombre: profesor.prfNombre,
      apellido: profesor.prfApellido,
      imagenUrl: profesor.prfFotoUrl ?? undefined,
    };
  }

  @Post()
  async create(@Body() data: ProfesorDto): Promise<ProfesorDto> {
    const profesor = await this.profesorService.create(data);
    return this.toDto(profesor);
  }

  @Get()
  async findAll(): Promise<ProfesorDto[]> {
    const profesores = await this.profesorService.findAll();
    return profesores.map((p) => this.toDto(p));
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<ProfesorDto> {
    const profesor = await this.profesorService.findOne(id);
    return this.toDto(profesor);
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() data: UpdateProfesorDto,
  ): Promise<ProfesorDto> {
    const profesor = await this.profesorService.update(id, data);
    return this.toDto(profesor);
  }

  @Delete(':id')
  async remove(@Param('id') id: string): Promise<{ ok: boolean }> {
    await this.profesorService.remove(id);
    return { ok: true };
  }
}
