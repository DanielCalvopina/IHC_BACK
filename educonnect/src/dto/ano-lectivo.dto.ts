// src/dto/ano-lectivo.dto.ts
import { IsString } from 'class-validator';

export class AnoLectivoDto {
  @IsString()
  descripcion: string; // mapea a anLdDesc
}
