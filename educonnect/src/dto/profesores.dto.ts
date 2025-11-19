import { IsOptional, IsString, Length } from 'class-validator';

export class ProfesorDto {
  @IsString()
  @Length(1, 13)
  id: string;

  @IsString()
  nombre: string;

  @IsString()
  apellido: string;

  @IsOptional()
  @IsString()
  imagenUrl?: string;
}
