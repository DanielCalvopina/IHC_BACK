import { IsBoolean, IsInt, IsOptional, IsString, Length } from 'class-validator';
import { PartialType } from '@nestjs/mapped-types';

/* =========== 
   ENTRADA 
   =========== */

export class CreateNotificacionDto {
  @IsString()
  @Length(1, 13)
  rpCed: string; // representante

  @IsOptional()
  @IsString()
  @Length(1, 13)
  almCed?: string; // alumno (para notificación por curso/alumno)

  @IsOptional()
  @IsInt()
  crsId?: number; // curso

  @IsOptional()
  @IsString()
  @Length(1, 13)
  prfCed?: string; // profesor que envía

  @IsString()
  @Length(1, 255)
  ntAsunto: string; // asunto de la notificación

  @IsString()
  ntDesc: string; // mensaje

  @IsBoolean()
  ntTipo: boolean; // true = global, false = por curso/alumno

  @IsString() // formato "YYYY-MM-DD"
  ntFecha: string;

  @IsOptional()
  @IsBoolean()
  status?: boolean; // leído / activo, por defecto true
}

export class UpdateNotificacionDto extends PartialType(CreateNotificacionDto) {}

export class CambiarStatusNotificacionDto {
  @IsBoolean()
  status: boolean;
}

/* =========== 
   SALIDA (vista) 
   =========== */

export interface NotificacionSimpleViewDto {
  ntId: number;
  ntAsunto: string;
  ntDesc: string;
  status: boolean;
  fecha: string;
}

export interface ProfesorMiniDto {
  id: string;
  nombre: string;
  apellido: string;
  imagenUrl?: string;
}

export interface CursoMiniDto {
  id: number;
  nombre: string;
  descripcion: string;
}

export interface CursoNotificacionesViewDto {
  curso: CursoMiniDto;
  profesor: ProfesorMiniDto | null;
  notificaciones: NotificacionSimpleViewDto[];
}

export interface AnoLectivoNotificacionesViewDto {
  id: number;
  descripcion: string;
  cursos: CursoNotificacionesViewDto[];
}

export interface AlumnoNotificacionesViewDto {
  id: string;
  nombre: string;
  apellido: string;
  foto?: string;
  anosLectivos: AnoLectivoNotificacionesViewDto[];
}

export interface NotificacionesPorRepresentanteDto {
  globales: NotificacionSimpleViewDto[];
  alumnos: AlumnoNotificacionesViewDto[];
}
