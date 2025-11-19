// src/dto/update-alumno.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { AlumnoDto } from './alumno.dto';

export class UpdateAlumnoDto extends PartialType(AlumnoDto) {}
