// src/modules/curso.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Curso } from '../entity/Curso';
import { AlmCurs } from '../entity/AlmCurs';
import { Alumno } from '../entity/Alumno';
import { AnLec } from '../entity/AnLec';
import { Materia } from '../entity/Materia';
import { Profesor } from '../entity/Profesor';
import { Categoria } from '../entity/Categoria';
import { Nota } from '../entity/Nota';
import { Asistencia } from '../entity/Asistencia';

import { CursoController } from '../controller/curso.controller';
import { CursoService } from '../service/curso.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Curso,
      AlmCurs,
      Alumno,
      AnLec,
      Materia,
      Profesor,
      Categoria,
      Nota,
      Asistencia,
    ]),
  ],
  controllers: [CursoController],
  providers: [CursoService],
  exports: [CursoService],
})
export class CursoModule {}
