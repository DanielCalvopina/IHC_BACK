// src/dto/curso.dto.ts
import {
  IsBoolean,
  IsInt,
  IsNumber,
  IsOptional,
  IsString,
  Length,
} from 'class-validator';
import { PartialType } from '@nestjs/mapped-types';

/* ==============
   DTOs de ENTRADA
   ============== */

// Crear / actualizar CURSO
export class CreateCursoDto {
  @IsInt()
  anLdId: number; // año lectivo (AN_LEC.AN_LD_ID)

  @IsInt()
  mtId: number; // materia (MATERIA.MT_ID)

  @IsOptional()
  @IsString()
  @Length(1, 13)
  prfCed?: string; // profesor (PROFESOR.PRF_CED)

  @IsString()
  crsNombre: string;

  @IsString()
  crsDesc: string;
}

export class UpdateCursoDto extends PartialType(CreateCursoDto) {}

// Vincular ALUMNO ↔ CURSO (ALM_CURS)
export class CreateAlmCursDto {
  @IsInt()
  crsId: number;

  @IsString()
  @Length(1, 13)
  almCed: string;

  @IsString()
  almCurDesc: string;
}

export class UpdateAlmCursDto extends PartialType(CreateAlmCursDto) {}

// CATEGORIA
export class CreateCategoriaDto {
  @IsString()
  ctDesc: string;
}

export class UpdateCategoriaDto extends PartialType(CreateCategoriaDto) {}

// NOTA
export class CreateNotaDto {
  @IsInt()
  almCurId: number;

  @IsInt()
  ctId: number;

  @IsOptional()
  @IsNumber()
  ntValor?: number;

  @IsString()
  mestre: string;

  @IsString()
  unidad: string;
}

export class UpdateNotaDto extends PartialType(CreateNotaDto) {}

// ASISTENCIA
export class CreateAsistenciaDto {
  @IsInt()
  almCurId: number;

  @IsBoolean()
  asAsistio: boolean;

  @IsString() // formato "YYYY-MM-DD"
  asDia: string;

  @IsString()
  asDesc: string;

  @IsOptional()
  @IsBoolean()
  asJust?: boolean;

  @IsOptional()
  @IsString()
  asJustDec?: string;
}

export class UpdateAsistenciaDto extends PartialType(CreateAsistenciaDto) {}

/* ==============
   DTOs de SALIDA (vista)
   ============== */

export interface CategoriaViewDto {
  id: number;
  descripcion: string;
}

export interface NotaInfoDto {
  id: number;
  valor: number | null;
  mestre: string;
  unidad: string;
}

export interface NotaConCategoriaDto {
  nota: NotaInfoDto;
  categoria: CategoriaViewDto | null;
}

export interface AsistenciaViewDto {
  id: number;
  asistio: boolean;
  dia: string;
  descripcion: string;
  justificado: boolean | null;
  justificacionDescripcion: string | null;
}

export interface ProfesorMiniDto {
  id: string;
  nombre: string;
  apellido: string;
  imagenUrl?: string;
}

export interface MateriaMiniDto {
  id: number;
  descripcion: string;
}

export interface CursoDetalleDto {
  id: number;
  nombre: string;
  descripcion: string;
  profesor: ProfesorMiniDto | null;
  materia: MateriaMiniDto | null;
  notas: NotaConCategoriaDto[];
  asistencias: AsistenciaViewDto[];
}

export interface AnoLectivoCursosDto {
  id: number;
  descripcion: string;
  cursos: CursoDetalleDto[];
}

export interface AlumnoMiniDto {
  id: string;
  nombre: string;
  apellido: string;
  foto?: string;
}

/**
 * Respuesta del detalle de cursos por alumno
 * (lo que quieres cuando consultas al estudiante).
 */
export interface AlumnoCursosDetalleDto {
  alumno: AlumnoMiniDto;
  anosLectivos: AnoLectivoCursosDto[];
}
