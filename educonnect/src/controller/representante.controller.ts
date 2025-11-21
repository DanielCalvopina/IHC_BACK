// src/controller/representante.controller.ts
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { IsString } from 'class-validator';

import { RepresentanteService } from '../service/representante.service';
import { RepresentanteDto } from '../dto/representante.dto';
import { UpdateRepresentanteDto } from '../dto/update-representante.dto';
import { Representante } from '../entity/Representante';

// DTOs solo para auth
class LoginRepresentanteDto {
  @IsString()
  identificador: string; // cédula O correo

  @IsString()
  password: string;
}
class RecoverPasswordDto {
  @IsString()
  identificador: string; // cédula O correo

  @IsString()
  newPassword: string;
}
class ChangePasswordDto {
  @IsString()
  identificador: string; // cédula O correo

  @IsString()
  oldPassword: string;

  @IsString()
  newPassword: string;
}

@Controller('representante')
export class RepresentanteController {
  constructor(
    private readonly representanteService: RepresentanteService,
  ) {}

  // Mapper: Entity -> DTO (no devolvemos la contraseña)
  private toDto(representante: Representante): RepresentanteDto {
    return {
      id: representante.rpCed,
      nombre: representante.rpNombre,
      apellido: representante.rpApellido,
      correo: representante.rpCorreo,
      numero: representante.rpNumero,
      foto: representante.rpFoto ?? undefined,
      // password NO se devuelve
    } as RepresentanteDto;
  }

  @Post()
  async create(@Body() data: RepresentanteDto): Promise<RepresentanteDto> {
    const representante = await this.representanteService.create(data);
    return this.toDto(representante);
  }

  @Get()
  async findAll(): Promise<RepresentanteDto[]> {
    const representantes = await this.representanteService.findAll();
    return representantes.map((r) => this.toDto(r));
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<RepresentanteDto> {
    const representante = await this.representanteService.findOne(id);
    return this.toDto(representante);
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() data: UpdateRepresentanteDto,
  ): Promise<RepresentanteDto> {
    const representante = await this.representanteService.update(id, data);
    return this.toDto(representante);
  }

  @Delete(':id')
  async remove(@Param('id') id: string): Promise<{ ok: boolean }> {
    await this.representanteService.remove(id);
    return { ok: true };
  }

  // 👀 ALUMNOS DEL REPRESENTANTE
  @Get(':id/alumnos')
  async getAlumnos(@Param('id') id: string) {
    return this.representanteService.getAlumnos(id);
  }

  // 🔐 LOGIN (cédula O correo)
  @Post('login')
  async login(
    @Body() data: LoginRepresentanteDto,
  ): Promise<RepresentanteDto> {
    const representante = await this.representanteService.login(
      data.identificador,
      data.password,
    );
    return this.toDto(representante);
  }

  // 🔄 CAMBIO DE CONTRASEÑA
  @Post('change-password')
  async changePassword(
    @Body() data: ChangePasswordDto,
  ): Promise<{ ok: boolean }> {
    await this.representanteService.changePassword(
      data.identificador,
      data.oldPassword,
      data.newPassword,
    );
    return { ok: true };
  }
  @Post('recover-password')
  async recoverPassword(
    @Body() data: RecoverPasswordDto,
  ): Promise<{ ok: boolean }> {
    await this.representanteService.recoverPassword(
      data.identificador,
      data.newPassword,
    );
    return { ok: true };
  }
}
