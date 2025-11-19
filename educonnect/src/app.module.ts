import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { typeOrmConfig } from './config/typeorm.config';
import { RepresentanteModule } from './modules/representante.module';
import { AlumnoModule } from './modules/alumno.module';
import { AnoLectivoModule } from './modules/ano-lectivo.module';
import { CursoModule } from './modules/curso.module';
import { MateriaModule } from './modules/materia.module';
import { ProfesorModule } from './modules/profesor.module';
import { NotificacionModule } from './modules/notificacion.module';
@Module({
  imports: [
    TypeOrmModule.forRoot(typeOrmConfig),
    RepresentanteModule,
    AlumnoModule,
    AnoLectivoModule,
    CursoModule,
    MateriaModule,
    ProfesorModule,
    NotificacionModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
