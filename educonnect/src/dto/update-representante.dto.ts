// src/dto/update-representante.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { RepresentanteDto } from './representante.dto';

export class UpdateRepresentanteDto extends PartialType(RepresentanteDto) {}
