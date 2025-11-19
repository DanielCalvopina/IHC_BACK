// src/dto/materia.dto.ts
import { IsString } from 'class-validator';

export class MateriaDto {
  @IsString()
  descripcion: string; // mapea a mtDesc
}
