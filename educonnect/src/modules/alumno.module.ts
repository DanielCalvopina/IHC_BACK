// src/modules/alumno.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Alumno } from '../entity/Alumno';
import { Representante } from '../entity/Representante';
import { PrsAlm } from '../entity/PrsAlm';
import { AlumnoService } from '../service/alumno.service';
import { AlumnoController } from '../controller/alumno.controller';
import { CursoModule } from './curso.module';

@Module({
  imports: [TypeOrmModule.forFeature([Alumno, Representante, PrsAlm]), CursoModule],
  controllers: [AlumnoController],
  providers: [AlumnoService],
  exports: [AlumnoService],
})
export class AlumnoModule {}
