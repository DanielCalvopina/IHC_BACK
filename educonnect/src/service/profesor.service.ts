// src/profesor/profesor.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Profesor } from '../entity/Profesor';
import { ProfesorDto } from '../dto/profesores.dto';
import { UpdateProfesorDto } from '../dto/update-profesor.dto';

@Injectable()
export class ProfesorService {
  constructor(
    @InjectRepository(Profesor)
    private readonly profesorRepository: Repository<Profesor>,
  ) {}

  async create(data: ProfesorDto): Promise<Profesor> {
    const profesor = this.profesorRepository.create({
      prfCed: data.id,
      prfNombre: data.nombre,
      prfApellido: data.apellido,
      prfFotoUrl: data.imagenUrl ?? null,
      prfCorreo: '',
      prfNumero: '',
      prfPss: '',
      prfStatus: true,
      createdAt: new Date().toISOString().split('T')[0], 
      updatedAt: null,
      deletedAt: null,
    });

    return this.profesorRepository.save(profesor);
  }

  async findAll(): Promise<Profesor[]> {
    return this.profesorRepository.find({
      where: { prfStatus: true },
    });
  }

  async findOne(id: string): Promise<Profesor> {
    const profesor = await this.profesorRepository.findOne({
      where: { prfCed: id, prfStatus: true },
    });

    if (!profesor) {
      throw new NotFoundException(`Profesor con id ${id} no encontrado`);
    }

    return profesor;
  }

  async update(id: string, data: UpdateProfesorDto): Promise<Profesor> {
    const profesor = await this.findOne(id);

    if (data.id !== undefined) {
      profesor.prfCed = data.id;
    }
    if (data.nombre !== undefined) {
      profesor.prfNombre = data.nombre;
    }
    if (data.apellido !== undefined) {
      profesor.prfApellido = data.apellido;
    }
    if (data.imagenUrl !== undefined) {
      profesor.prfFotoUrl = data.imagenUrl;
    }

    profesor.updatedAt = new Date().toISOString().split('T')[0];

    return this.profesorRepository.save(profesor);
  }

  async remove(id: string): Promise<void> {
    const profesor = await this.findOne(id);

    profesor.prfStatus = false;
    profesor.deletedAt = new Date().toISOString().split('T')[0];

    await this.profesorRepository.save(profesor);
  }
}
