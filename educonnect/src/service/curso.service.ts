// src/service/curso.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, IsNull } from 'typeorm';

import { Curso } from '../entity/Curso';
import { AlmCurs } from '../entity/AlmCurs';
import { Alumno } from '../entity/Alumno';
import { AnLec } from '../entity/AnLec';
import { Materia } from '../entity/Materia';
import { Profesor } from '../entity/Profesor';
import { Categoria } from '../entity/Categoria';
import { Nota } from '../entity/Nota';
import { Asistencia } from '../entity/Asistencia';

import {
  CreateCursoDto,
  UpdateCursoDto,
  CreateAlmCursDto,
  UpdateAlmCursDto,
  CreateCategoriaDto,
  UpdateCategoriaDto,
  CreateNotaDto,
  UpdateNotaDto,
  CreateAsistenciaDto,
  UpdateAsistenciaDto,
  AlumnoCursosDetalleDto,
  AnoLectivoCursosDto,
  CursoDetalleDto,
  ProfesorMiniDto,
  MateriaMiniDto,
  NotaConCategoriaDto,
  AsistenciaViewDto,
} from '../dto/curso.dto';

@Injectable()
export class CursoService {
  constructor(
    @InjectRepository(Curso)
    private readonly cursoRepo: Repository<Curso>,
    @InjectRepository(AlmCurs)
    private readonly almCursRepo: Repository<AlmCurs>,
    @InjectRepository(Alumno)
    private readonly alumnoRepo: Repository<Alumno>,
    @InjectRepository(AnLec)
    private readonly anLecRepo: Repository<AnLec>,
    @InjectRepository(Materia)
    private readonly materiaRepo: Repository<Materia>,
    @InjectRepository(Profesor)
    private readonly profesorRepo: Repository<Profesor>,
    @InjectRepository(Categoria)
    private readonly categoriaRepo: Repository<Categoria>,
    @InjectRepository(Nota)
    private readonly notaRepo: Repository<Nota>,
    @InjectRepository(Asistencia)
    private readonly asistenciaRepo: Repository<Asistencia>,
  ) {}

  private today(): string {
    return new Date().toISOString().split('T')[0];
  }

  /* ===================
     CURSO
     =================== */

  async createCurso(dto: CreateCursoDto): Promise<Curso> {
    const curso = this.cursoRepo.create({
      anLdId: dto.anLdId,
      mtId: dto.mtId,
      prfCed: dto.prfCed ?? null,
      crsNombre: dto.crsNombre,
      crsDesc: dto.crsDesc,
      status: true,
      createdAt: this.today(),
      updatedAt: null,
      deletedAt: null,
    });

    return this.cursoRepo.save(curso);
  }

  async updateCurso(id: number, dto: UpdateCursoDto): Promise<Curso> {
    const curso = await this.cursoRepo.findOne({
      where: { crsId: id, status: true },
    });
    if (!curso) throw new NotFoundException(`Curso ${id} no encontrado`);

    if (dto.anLdId !== undefined) curso.anLdId = dto.anLdId;
    if (dto.mtId !== undefined) curso.mtId = dto.mtId;
    if (dto.prfCed !== undefined) curso.prfCed = dto.prfCed;
    if (dto.crsNombre !== undefined) curso.crsNombre = dto.crsNombre;
    if (dto.crsDesc !== undefined) curso.crsDesc = dto.crsDesc;

    curso.updatedAt = this.today();

    return this.cursoRepo.save(curso);
  }

  async findAllCursos(): Promise<Curso[]> {
    return this.cursoRepo.find({ where: { status: true } });
  }

  async findCursoById(id: number): Promise<Curso> {
    const curso = await this.cursoRepo.findOne({
      where: { crsId: id, status: true },
    });
    if (!curso) throw new NotFoundException(`Curso ${id} no encontrado`);
    return curso;
  }

  async deleteCurso(id: number): Promise<void> {
    const curso = await this.findCursoById(id);
    curso.status = false;
    curso.deletedAt = this.today();
    await this.cursoRepo.save(curso);
  }

  /* ===================
     ALM_CURS (vínculo alumno-curso)
     =================== */

  async asignarAlumnoACurso(dto: CreateAlmCursDto): Promise<AlmCurs> {
    const alumno = await this.alumnoRepo.findOne({
      where: { almCed: dto.almCed, almStatus: true },
    });
    if (!alumno) {
      throw new NotFoundException(`Alumno ${dto.almCed} no encontrado`);
    }

    await this.findCursoById(dto.crsId);

    const almCurs = this.almCursRepo.create({
      almCed: dto.almCed,
      crsId: dto.crsId,
      almCurDesc: dto.almCurDesc,
      status: true,
    });

    return this.almCursRepo.save(almCurs);
  }

  async actualizarAlmCurs(
    id: number,
    dto: UpdateAlmCursDto,
  ): Promise<AlmCurs> {
    const almCur = await this.almCursRepo.findOne({
      where: { almCurId: id, status: true },
    });
    if (!almCur) {
      throw new NotFoundException(`Alumno-curso ${id} no encontrado`);
    }

    if (dto.crsId !== undefined) almCur.crsId = dto.crsId;
    if (dto.almCed !== undefined) almCur.almCed = dto.almCed;
    if (dto.almCurDesc !== undefined) almCur.almCurDesc = dto.almCurDesc;

    return this.almCursRepo.save(almCur);
  }

  async eliminarAlmCurs(id: number): Promise<void> {
    const almCur = await this.almCursRepo.findOne({
      where: { almCurId: id, status: true },
    });
    if (!almCur) {
      throw new NotFoundException(`Alumno-curso ${id} no encontrado`);
    }
    almCur.status = false;
    await this.almCursRepo.save(almCur);
  }

  /* ===================
     CATEGORIA
     =================== */

  async crearCategoria(dto: CreateCategoriaDto): Promise<Categoria> {
    const cat = this.categoriaRepo.create({
      ctDesc: dto.ctDesc,
      createdAt: this.today(),
      updatedAt: null,
      deletedAt: null,
      status: true,
    });
    return this.categoriaRepo.save(cat);
  }

  async actualizarCategoria(
    id: number,
    dto: UpdateCategoriaDto,
  ): Promise<Categoria> {
    const cat = await this.categoriaRepo.findOne({
      where: { ctId: id, status: true },
    });
    if (!cat) throw new NotFoundException(`Categoria ${id} no encontrada`);

    if (dto.ctDesc !== undefined) cat.ctDesc = dto.ctDesc;
    cat.updatedAt = this.today();

    return this.categoriaRepo.save(cat);
  }

  async listarCategorias(): Promise<Categoria[]> {
    return this.categoriaRepo.find({ where: { status: true } });
  }

  async eliminarCategoria(id: number): Promise<void> {
    const cat = await this.categoriaRepo.findOne({
      where: { ctId: id, status: true },
    });
    if (!cat) throw new NotFoundException(`Categoria ${id} no encontrada`);
    cat.status = false;
    cat.deletedAt = this.today();
    await this.categoriaRepo.save(cat);
  }

  /* ===================
     NOTA
     =================== */

  async crearNota(dto: CreateNotaDto): Promise<Nota> {
    const almCur = await this.almCursRepo.findOne({
      where: { almCurId: dto.almCurId, status: true },
    });
    if (!almCur) {
      throw new NotFoundException(`AlmCur ${dto.almCurId} no encontrado`);
    }

    const cat = await this.categoriaRepo.findOne({
      where: { ctId: dto.ctId, status: true },
    });
    if (!cat) {
      throw new NotFoundException(`Categoria ${dto.ctId} no encontrada`);
    }

    const nota = this.notaRepo.create({
      almCurId: dto.almCurId,
      ctId: dto.ctId,
      ntValor: dto.ntValor ?? null,
      createdAt: this.today(),
      updatedAt: null,
      deletedAt: null,
      mestre: dto.mestre,
      unidad: dto.unidad,
    });

    return this.notaRepo.save(nota);
  }

  async actualizarNota(id: number, dto: UpdateNotaDto): Promise<Nota> {
    const nota = await this.notaRepo.findOne({
      where: { ntId: id, deletedAt: IsNull() },
    });
    if (!nota) throw new NotFoundException(`Nota ${id} no encontrada`);

    if (dto.almCurId !== undefined) nota.almCurId = dto.almCurId;
    if (dto.ctId !== undefined) nota.ctId = dto.ctId;
    if (dto.ntValor !== undefined) nota.ntValor = dto.ntValor;
    if (dto.mestre !== undefined) nota.mestre = dto.mestre;
    if (dto.unidad !== undefined) nota.unidad = dto.unidad;

    nota.updatedAt = this.today();

    return this.notaRepo.save(nota);
  }

  async eliminarNota(id: number): Promise<void> {
    const nota = await this.notaRepo.findOne({
      where: { ntId: id, deletedAt: IsNull() },
    });
    if (!nota) throw new NotFoundException(`Nota ${id} no encontrada`);

    nota.deletedAt = this.today();
    await this.notaRepo.save(nota);
  }

  /* ===================
     ASISTENCIA
     =================== */

  async crearAsistencia(dto: CreateAsistenciaDto): Promise<Asistencia> {
    const almCur = await this.almCursRepo.findOne({
      where: { almCurId: dto.almCurId, status: true },
    });
    if (!almCur) {
      throw new NotFoundException(`AlmCur ${dto.almCurId} no encontrado`);
    }

    const asistencia = this.asistenciaRepo.create({
      almCurId: dto.almCurId,
      asAsistio: dto.asAsistio,
      asDia: dto.asDia,
      asDesc: dto.asDesc,
      asJust: dto.asJust ?? null,
      asJustDec: dto.asJustDec ?? null,
      createdAt: this.today(),
      updatedAt: null,
      deletedAt: null,
    });

    return this.asistenciaRepo.save(asistencia);
  }

  async actualizarAsistencia(
    id: number,
    dto: UpdateAsistenciaDto,
  ): Promise<Asistencia> {
    const asistencia = await this.asistenciaRepo.findOne({
      where: { asId: id, deletedAt: IsNull() },
    });
    if (!asistencia) {
      throw new NotFoundException(`Asistencia ${id} no encontrada`);
    }

    if (dto.almCurId !== undefined) asistencia.almCurId = dto.almCurId;
    if (dto.asAsistio !== undefined) asistencia.asAsistio = dto.asAsistio;
    if (dto.asDia !== undefined) asistencia.asDia = dto.asDia;
    if (dto.asDesc !== undefined) asistencia.asDesc = dto.asDesc;
    if (dto.asJust !== undefined) asistencia.asJust = dto.asJust;
    if (dto.asJustDec !== undefined) asistencia.asJustDec = dto.asJustDec;

    asistencia.updatedAt = this.today();

    return this.asistenciaRepo.save(asistencia);
  }

  async eliminarAsistencia(id: number): Promise<void> {
    const asistencia = await this.asistenciaRepo.findOne({
      where: { asId: id, deletedAt: IsNull() },
    });
    if (!asistencia) {
      throw new NotFoundException(`Asistencia ${id} no encontrada`);
    }

    asistencia.deletedAt = this.today();
    await this.asistenciaRepo.save(asistencia);
  }

  /* ===============================
     DETALLE DE CURSOS POR ALUMNO
     =============================== */

  async getCursosDetallePorAlumno(
    almCed: string,
  ): Promise<AlumnoCursosDetalleDto> {
    const alumno = await this.alumnoRepo.findOne({
      where: { almCed, almStatus: true },
    });
    if (!alumno) {
      throw new NotFoundException(`Alumno ${almCed} no encontrado`);
    }

    const almCursList = await this.almCursRepo.find({
      where: { almCed, status: true },
      relations: [
        'crs',
        'crs.anLd',
        'crs.prfCed2',
        'crs.mt',
        'asistencias',
        'notas',
        'notas.ct',
      ],
    });

    const anosMap = new Map<number, AnoLectivoCursosDto>();

    for (const almCur of almCursList) {
      const curso = almCur.crs as Curso;
      const anLec = curso.anLd as AnLec;
      const profesor = curso.prfCed2 as Profesor | null;
      const materia = curso.mt as Materia | null;

      let anoDto = anosMap.get(anLec.anLdId);
      if (!anoDto) {
        anoDto = {
          id: anLec.anLdId,
          descripcion: anLec.anLdDesc,
          cursos: [],
        };
        anosMap.set(anLec.anLdId, anoDto);
      }

      const profesorDto: ProfesorMiniDto | null = profesor
        ? {
            id: profesor.prfCed,
            nombre: profesor.prfNombre,
            apellido: profesor.prfApellido,
            imagenUrl: profesor.prfFotoUrl ?? undefined,
          }
        : null;

      const materiaDto: MateriaMiniDto | null = materia
        ? {
            id: materia.mtId,
            descripcion: materia.mtDesc,
          }
        : null;

      const notasDto: NotaConCategoriaDto[] = (almCur.notas ?? []).map(
        (nota: Nota) => ({
          nota: {
            id: nota.ntId,
            valor: nota.ntValor,
            mestre: nota.mestre,
            unidad: nota.unidad,
          },
          categoria: nota.ct
            ? {
                id: nota.ct.ctId,
                descripcion: nota.ct.ctDesc,
              }
            : null,
        }),
      );

      const asistenciasDto: AsistenciaViewDto[] = (
        almCur.asistencias ?? []
      ).map((as: Asistencia) => ({
        id: as.asId,
        asistio: as.asAsistio,
        dia: as.asDia,
        descripcion: as.asDesc,
        justificado: as.asJust,
        justificacionDescripcion: as.asJustDec,
      }));

      const cursoDto: CursoDetalleDto = {
        id: curso.crsId,
        nombre: curso.crsNombre,
        descripcion: curso.crsDesc,
        profesor: profesorDto,
        materia: materiaDto,
        notas: notasDto,
        asistencias: asistenciasDto,
      };

      anoDto.cursos.push(cursoDto);
    }

    return {
      alumno: {
        id: alumno.almCed,
        nombre: alumno.almNombre,
        apellido: alumno.almApellido,
        foto: alumno.almFoto ?? undefined,
      },
      anosLectivos: Array.from(anosMap.values()),
    };
  }
}
