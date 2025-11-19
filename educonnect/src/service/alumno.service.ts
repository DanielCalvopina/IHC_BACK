// src/service/alumno.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Alumno } from '../entity/Alumno';
import { Representante } from '../entity/Representante';
import { PrsAlm } from '../entity/PrsAlm';
import { AlumnoDto } from '../dto/alumno.dto';
import { UpdateAlumnoDto } from '../dto/update-alumno.dto';

@Injectable()
export class AlumnoService {
  constructor(
    @InjectRepository(Alumno)
    private readonly alumnoRepository: Repository<Alumno>,
    @InjectRepository(Representante)
    private readonly representanteRepository: Repository<Representante>,
    @InjectRepository(PrsAlm)
    private readonly prsAlmRepository: Repository<PrsAlm>,
  ) {}

  private todayString(): string {
    return new Date().toISOString().split('T')[0]; // "YYYY-MM-DD"
  }

  // CREATE
  async create(data: AlumnoDto): Promise<Alumno> {
    const alumno = this.alumnoRepository.create({
      almCed: data.id,
      almNombre: data.nombre,
      almApellido: data.apellido,
      almFoto: data.foto ?? null,
      almStatus: true,
      createdAt: this.todayString(),
      updatedAt: null,
      deletedAt: null,
    });

    return this.alumnoRepository.save(alumno);
  }

  // READ ALL
  async findAll(): Promise<Alumno[]> {
    return this.alumnoRepository.find({
      where: { almStatus: true },
    });
  }

  // READ ONE
  async findOne(cedula: string): Promise<Alumno> {
    const alumno = await this.alumnoRepository.findOne({
      where: { almCed: cedula, almStatus: true },
    });

    if (!alumno) {
      throw new NotFoundException(`Alumno con cédula ${cedula} no encontrado`);
    }

    return alumno;
  }

  // UPDATE
  async update(cedula: string, data: UpdateAlumnoDto): Promise<Alumno> {
    const alumno = await this.findOne(cedula);

    if (data.id !== undefined) alumno.almCed = data.id;
    if (data.nombre !== undefined) alumno.almNombre = data.nombre;
    if (data.apellido !== undefined) alumno.almApellido = data.apellido;
    if (data.foto !== undefined) alumno.almFoto = data.foto;

    alumno.updatedAt = this.todayString();

    return this.alumnoRepository.save(alumno);
  }

  // DELETE (lógico)
  async remove(cedula: string): Promise<void> {
    const alumno = await this.findOne(cedula);

    alumno.almStatus = false;
    alumno.deletedAt = this.todayString();

    await this.alumnoRepository.save(alumno);
  }

  // 🔗 VINCULAR ALUMNO CON REPRESENTANTE
  async vincularConRepresentante(
    almCed: string,
    rpCed: string,
  ): Promise<PrsAlm> {
    const alumno = await this.alumnoRepository.findOne({
      where: { almCed, almStatus: true },
    });
    if (!alumno) {
      throw new NotFoundException(
        `Alumno con cédula ${almCed} no encontrado o inactivo`,
      );
    }

    const representante = await this.representanteRepository.findOne({
      where: { rpCed, rpStatus: true },
    });
    if (!representante) {
      throw new NotFoundException(
        `Representante con cédula ${rpCed} no encontrado o inactivo`,
      );
    }

    // Verificar si ya existe esa relación
    const existente = await this.prsAlmRepository.findOne({
      where: {
        almCed2: { almCed },
        rpCed2: { rpCed },
      },
      relations: ['almCed2', 'rpCed2'],
    });

    if (existente) {
      return existente;
    }

    const relacion = this.prsAlmRepository.create({
      almCed2: alumno,
      rpCed2: representante,
      // si tu PrsAlm tiene más campos (status, fechas, etc.) los asignas aquí
    });

    return this.prsAlmRepository.save(relacion);
  }

  // 👀 OBTENER ALUMNOS POR REPRESENTANTE
  async findByRepresentante(rpCed: string): Promise<Alumno[]> {
    const representante = await this.representanteRepository.findOne({
      where: { rpCed, rpStatus: true },
    });
    if (!representante) {
      throw new NotFoundException(
        `Representante con cédula ${rpCed} no encontrado o inactivo`,
      );
    }

    const relaciones = await this.prsAlmRepository.find({
      where: { rpCed2: { rpCed } },
      relations: ['almCed2'],
    });

    const alumnos = relaciones
      .map((rel) => rel.almCed2)
      .filter((a) => !!a && a.almStatus);

    return alumnos;
  }
}
