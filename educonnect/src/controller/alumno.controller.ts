// src/controller/alumno.controller.ts
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { AlumnoService } from '../service/alumno.service';
import { AlumnoDto } from '../dto/alumno.dto';
import { UpdateAlumnoDto } from '../dto/update-alumno.dto';
import { VincularAlumnoRepresentanteDto } from '../dto/vincular-alumno-representante.dto';
import { Alumno } from '../entity/Alumno';
import { PrsAlm } from '../entity/PrsAlm';

@Controller('alumno')
export class AlumnoController {
  constructor(private readonly alumnoService: AlumnoService) {}

  // 🔹 helper para mapear entity -> DTO
  private toDto(alumno: Alumno): AlumnoDto {
    return {
      id: alumno.almCed,
      nombre: alumno.almNombre,
      apellido: alumno.almApellido,
      foto: alumno.almFoto ?? undefined,
    };
  }

  @Post()
  async create(@Body() data: AlumnoDto): Promise<AlumnoDto> {
    const alumno = await this.alumnoService.create(data);
    return this.toDto(alumno);
  }

  @Get()
  async findAll(): Promise<AlumnoDto[]> {
    const alumnos = await this.alumnoService.findAll();
    return alumnos.map((a) => this.toDto(a));
  }

  @Get(':cedula')
  async findOne(@Param('cedula') cedula: string): Promise<AlumnoDto> {
    const alumno = await this.alumnoService.findOne(cedula);
    return this.toDto(alumno);
  }

  @Patch(':cedula')
  async update(
    @Param('cedula') cedula: string,
    @Body() data: UpdateAlumnoDto,
  ): Promise<AlumnoDto> {
    const alumno = await this.alumnoService.update(cedula, data);
    return this.toDto(alumno);
  }

  @Delete(':cedula')
  async remove(@Param('cedula') cedula: string): Promise<{ ok: boolean }> {
    await this.alumnoService.remove(cedula);
    return { ok: true };
  }

  // 🔗 Vincular alumno con representante (puedes devolver solo estado o la relación)
  @Post('vincular-representante')
  async vincularAlumnoConRepresentante(
    @Body() body: VincularAlumnoRepresentanteDto,
  ): Promise<PrsAlm> {
    // aquí puedes crear un DTO de respuesta si no quieres devolver todo PrsAlm
    return this.alumnoService.vincularConRepresentante(
      body.alumnoCedula,
      body.representanteCedula,
    );
  }

  // 👀 Obtener alumnos por representante - también en DTO
  @Get('representante/:rpCed')
  async getAlumnosPorRepresentante(
    @Param('rpCed') rpCed: string,
  ): Promise<AlumnoDto[]> {
    const alumnos = await this.alumnoService.findByRepresentante(rpCed);
    return alumnos.map((a) => this.toDto(a));
  }
}
