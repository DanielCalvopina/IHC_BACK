// src/dto/alumno.dto.ts
import { IsOptional, IsString, Length } from 'class-validator';

export class AlumnoDto {
  @IsString()
  @Length(1, 13)
  id: string; // almCed

  @IsString()
  nombre: string; // almNombre

  @IsString()
  apellido: string; // almApellido

  @IsOptional()
  @IsString()
  foto?: string; // almFoto
}
