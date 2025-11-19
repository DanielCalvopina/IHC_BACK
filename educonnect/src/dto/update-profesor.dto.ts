// src/dto/update-profesor.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { ProfesorDto } from './profesores.dto';

export class UpdateProfesorDto extends PartialType(ProfesorDto) {}
