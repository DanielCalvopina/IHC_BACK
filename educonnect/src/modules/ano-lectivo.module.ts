// src/modules/ano-lectivo.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AnLec } from '../entity/AnLec';
import { AnoLectivoService } from '../service/ano-lectivo.service';
import { AnoLectivoController } from '../controller/ano-lectivo.controller';

@Module({
  imports: [TypeOrmModule.forFeature([AnLec])],
  controllers: [AnoLectivoController],
  providers: [AnoLectivoService],
  exports: [AnoLectivoService],
})
export class AnoLectivoModule {}
