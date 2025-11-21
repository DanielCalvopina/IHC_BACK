// src/service/representante.service.ts
import {
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

import { Representante } from '../entity/Representante';
import { RepresentanteDto } from '../dto/representante.dto';
import { UpdateRepresentanteDto } from '../dto/update-representante.dto';
import { AlumnoService } from './alumno.service';
import { Alumno } from '../entity/Alumno';

@Injectable()
export class RepresentanteService {
  constructor(
    @InjectRepository(Representante)
    private readonly representanteRepository: Repository<Representante>,
    private readonly alumnoService: AlumnoService,
  ) {}

  private todayString(): string {
    return new Date().toISOString().split('T')[0]; // YYYY-MM-DD
  }

  private readonly SALT_ROUNDS = 10;

  // 🔎 Buscar por cédula O correo
  private async findByIdentifier(
    identificador: string,
  ): Promise<Representante | null> {
    return this.representanteRepository.findOne({
      where: [
        { rpCed: identificador, rpStatus: true },
        { rpCorreo: identificador, rpStatus: true },
      ],
    });
  }

  // CREATE
  async create(data: RepresentanteDto): Promise<Representante> {
    const hashedPass = await bcrypt.hash(data.password, this.SALT_ROUNDS);

    const representante = this.representanteRepository.create({
      rpCed: data.id,
      rpNombre: data.nombre,
      rpApellido: data.apellido,
      rpCorreo: data.correo,
      rpNumero: data.numero,
      rpPass: hashedPass,
      rpFoto: data.foto ?? null,
      rpStatus: true,
      createdAt: this.todayString(),
      updatedAt: null,
      deletedAt: null,
    });

    return this.representanteRepository.save(representante);
  }

  // READ ALL
  async findAll(): Promise<Representante[]> {
    return this.representanteRepository.find({
      where: { rpStatus: true },
    });
  }

  // READ ONE (por cédula)
  async findOne(id: string): Promise<Representante> {
    const representante = await this.representanteRepository.findOne({
      where: { rpCed: id, rpStatus: true },
    });

    if (!representante) {
      throw new NotFoundException(
        `Representante con cédula ${id} no encontrado`,
      );
    }

    return representante;
  }

  // UPDATE (datos básicos, NO contraseña)
  async update(
    id: string,
    data: UpdateRepresentanteDto,
  ): Promise<Representante> {
    const representante = await this.findOne(id);

    if (data.id !== undefined) representante.rpCed = data.id;
    if (data.nombre !== undefined) representante.rpNombre = data.nombre;
    if (data.apellido !== undefined) representante.rpApellido = data.apellido;
    if (data.correo !== undefined) representante.rpCorreo = data.correo;
    if (data.numero !== undefined) representante.rpNumero = data.numero;
    if (data.foto !== undefined) representante.rpFoto = data.foto;

    representante.updatedAt = this.todayString();

    return this.representanteRepository.save(representante);
  }

  // DELETE lógico
  async remove(id: string): Promise<void> {
    const representante = await this.findOne(id);

    representante.rpStatus = false;
    representante.deletedAt = this.todayString();

    await this.representanteRepository.save(representante);
  }

  // 👀 ALUMNOS POR REPRESENTANTE
  async getAlumnos(id: string): Promise<Alumno[]> {
    return this.alumnoService.findByRepresentante(id);
  }

  // 🔐 LOGIN (por cédula O correo)
  async login(
    identificador: string,
    password: string,
  ): Promise<Representante> {
    const representante = await this.findByIdentifier(identificador);

    // Para no revelar si existe o no, devolvemos mismo error
    if (!representante) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    const match = await bcrypt.compare(password, representante.rpPass);
    if (!match) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    return representante;
  }

  // 🔄 CAMBIO DE CONTRASEÑA (por cédula O correo)
  async changePassword(
    identificador: string,
    oldPassword: string,
    newPassword: string,
  ): Promise<void> {
    const representante = await this.findByIdentifier(identificador);

    if (!representante) {
      throw new NotFoundException('Representante no encontrado');
    }

    const match = await bcrypt.compare(oldPassword, representante.rpPass);
    if (!match) {
      throw new UnauthorizedException('Contraseña actual incorrecta');
    }

    const hashedNewPass = await bcrypt.hash(newPassword, this.SALT_ROUNDS);
    representante.rpPass = hashedNewPass;
    representante.updatedAt = this.todayString();

    await this.representanteRepository.save(representante);
  }
    async recoverPassword(
    identificador: string,
    newPassword: string,
  ): Promise<void> {
    const representante = await this.findByIdentifier(identificador);

    if (!representante) {
      throw new NotFoundException('Representante no encontrado');
    }

    const hashedNewPass = await bcrypt.hash(newPassword, this.SALT_ROUNDS);
    representante.rpPass = hashedNewPass;
    representante.updatedAt = this.todayString();

    await this.representanteRepository.save(representante);
  }
}
