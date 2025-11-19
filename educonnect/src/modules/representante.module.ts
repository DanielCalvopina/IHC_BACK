// src/modules/representante.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Representante } from '../entity/Representante';
import { RepresentanteController } from '../controller/representante.controller';
import { RepresentanteService } from '../service/representante.service';
import { AlumnoModule } from './alumno.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Representante]),
    AlumnoModule,
  ],
  controllers: [RepresentanteController],
  providers: [RepresentanteService],
  exports: [RepresentanteService],
})
export class RepresentanteModule {}
