// src/module/notificacion.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { NotificacionController } from '../controller/notificacion.controller';
import { NotificacionService } from '../service/notificacion.service';

import { Notificaciones } from '../entity/Notificaciones';
import { Representante } from '../entity/Representante';
import { Alumno } from '../entity/Alumno';
import { Curso } from '../entity/Curso';
import { AnLec } from '../entity/AnLec';
import { Profesor } from '../entity/Profesor';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Notificaciones,
      Representante,
      Alumno,
      Curso,
      AnLec,
      Profesor,
    ]),
  ],
  controllers: [NotificacionController],
  providers: [NotificacionService],
  exports: [NotificacionService],
})
export class NotificacionModule {}
