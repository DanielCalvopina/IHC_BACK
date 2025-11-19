// src/dto/update-materia.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { MateriaDto } from './materia.dto';

export class UpdateMateriaDto extends PartialType(MateriaDto) {}
