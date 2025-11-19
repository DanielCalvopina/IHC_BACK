// src/dto/vincular-alumno-representante.dto.ts
import { IsString, Length } from 'class-validator';

export class VincularAlumnoRepresentanteDto {
  @IsString()
  @Length(1, 13)
  alumnoCedula: string; // almCed

  @IsString()
  @Length(1, 13)
  representanteCedula: string; // rpCed
}
