// src/service/ano-lectivo.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AnLec } from '../entity/AnLec';
import { AnoLectivoDto } from '../dto/ano-lectivo.dto';
import { UpdateAnoLectivoDto } from '../dto/update-ano-lectivo.dto';

@Injectable()
export class AnoLectivoService {
  constructor(
    @InjectRepository(AnLec)
    private readonly anoLectivoRepository: Repository<AnLec>,
  ) {}

  private todayString(): string {
    return new Date().toISOString().split('T')[0]; // "YYYY-MM-DD"
  }

  // CREATE
  async create(data: AnoLectivoDto): Promise<AnLec> {
    const anLec = this.anoLectivoRepository.create({
      anLdDesc: data.descripcion,
      status: true,
      createdAt: this.todayString(),
      updatedAt: null,
      deletedAt: null,
    });

    return this.anoLectivoRepository.save(anLec);
  }

  // READ ALL
  async findAll(): Promise<AnLec[]> {
    return this.anoLectivoRepository.find({
      where: { status: true },
    });
  }

  // READ ONE
  async findOne(id: number): Promise<AnLec> {
    const anLec = await this.anoLectivoRepository.findOne({
      where: { anLdId: id, status: true },
    });

    if (!anLec) {
      throw new NotFoundException(`Año lectivo con id ${id} no encontrado`);
    }

    return anLec;
  }

  // UPDATE
  async update(
    id: number,
    data: UpdateAnoLectivoDto,
  ): Promise<AnLec> {
    const anLec = await this.findOne(id);

    if (data.descripcion !== undefined) {
      anLec.anLdDesc = data.descripcion;
    }

    anLec.updatedAt = this.todayString();

    return this.anoLectivoRepository.save(anLec);
  }

  // DELETE lógico
  async remove(id: number): Promise<void> {
    const anLec = await this.findOne(id);

    anLec.status = false;
    anLec.deletedAt = this.todayString();

    await this.anoLectivoRepository.save(anLec);
  }
}
