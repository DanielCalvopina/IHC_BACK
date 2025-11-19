// src/dto/representante.dto.ts
import { IsEmail, IsOptional, IsString, Length } from 'class-validator';

export class RepresentanteDto {
  @IsString()
  @Length(1, 13)
  id: string; // rpCed

  @IsString()
  nombre: string; // rpNombre

  @IsString()
  apellido: string; // rpApellido

  @IsEmail()
  correo: string; // rpCorreo

  @IsString()
  @Length(1, 15)
  numero: string; // rpNumero

  @IsString()
  password: string; // rpPass

  @IsOptional()
  @IsString()
  foto?: string; // rpFoto
}
