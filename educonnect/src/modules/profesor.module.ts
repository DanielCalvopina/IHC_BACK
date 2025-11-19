// src/profesor/profesor.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Profesor } from '../entity/Profesor';
import { ProfesorController } from '../controller/profesor.controller';
import { ProfesorService } from '../service/profesor.service';

@Module({
  imports: [TypeOrmModule.forFeature([Profesor])],
  controllers: [ProfesorController],
  providers: [ProfesorService],
  exports: [ProfesorService],
})
export class ProfesorModule {}
