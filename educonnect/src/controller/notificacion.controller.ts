// src/controller/notificacion.controller.ts
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { NotificacionService } from '../service/notificacion.service';
import {
  CambiarStatusNotificacionDto,
  CreateNotificacionDto,
  NotificacionesPorRepresentanteDto,
  UpdateNotificacionDto,
} from '../dto/notificacion.dto';
import { Notificaciones } from '../entity/Notificaciones';

@Controller('notificacion')
export class NotificacionController {
  constructor(private readonly notificacionService: NotificacionService) {}

  // Crear notificación
  @Post()
  create(@Body() dto: CreateNotificacionDto): Promise<Notificaciones> {
    return this.notificacionService.create(dto);
  }

  // Actualizar notificación (campos generales)
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateNotificacionDto,
  ): Promise<Notificaciones> {
    return this.notificacionService.update(id, dto);
  }

  // Eliminar (soft delete) notificación
  @Delete(':id')
  async delete(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<void> {
    await this.notificacionService.delete(id);
  }

  // Cambiar únicamente el status de la notificación
  @Patch(':id/status')
  cambiarStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: CambiarStatusNotificacionDto,
  ): Promise<Notificaciones> {
    return this.notificacionService.cambiarStatus(id, dto);
  }

  // Obtener todas las notificaciones agrupadas por representante
  @Get('representante/:rpCed')
  getPorRepresentante(
    @Param('rpCed') rpCed: string,
  ): Promise<NotificacionesPorRepresentanteDto> {
    return this.notificacionService.getPorRepresentante(rpCed);
  }
}
