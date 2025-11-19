// src/service/materia.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Materia } from '../entity/Materia';
import { MateriaDto } from '../dto/materia.dto';
import { UpdateMateriaDto } from '../dto/update-materia.dto';

@Injectable()
export class MateriaService {
  constructor(
    @InjectRepository(Materia)
    private readonly materiaRepository: Repository<Materia>,
  ) {}

  async create(data: MateriaDto): Promise<Materia> {
    const today = new Date().toISOString().split('T')[0]; // "YYYY-MM-DD"

    const materia = this.materiaRepository.create({
      mtDesc: data.descripcion,
      mtStatus: true,
      createdAt: today,
      updatedAt: null,
      deletedAt: null,
    });

    return this.materiaRepository.save(materia);
  }

  async findAll(): Promise<Materia[]> {
    return this.materiaRepository.find({
      where: { mtStatus: true },
    });
  }

  async findOne(id: number): Promise<Materia> {
    const materia = await this.materiaRepository.findOne({
      where: { mtId: id, mtStatus: true },
    });

    if (!materia) {
      throw new NotFoundException(`Materia con id ${id} no encontrada`);
    }

    return materia;
  }

  async update(id: number, data: UpdateMateriaDto): Promise<Materia> {
    const materia = await this.findOne(id);

    if (data.descripcion !== undefined) {
      materia.mtDesc = data.descripcion;
    }

    materia.updatedAt = new Date().toISOString().split('T')[0];

    return this.materiaRepository.save(materia);
  }

  async remove(id: number): Promise<void> {
    const materia = await this.findOne(id);

    materia.mtStatus = false;
    materia.deletedAt = new Date().toISOString().split('T')[0];

    await this.materiaRepository.save(materia);
  }
}
