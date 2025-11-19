// src/dto/update-ano-lectivo.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { AnoLectivoDto } from './ano-lectivo.dto';

export class UpdateAnoLectivoDto extends PartialType(AnoLectivoDto) {}
