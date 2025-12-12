// src/service/notificacion.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, IsNull, Repository } from 'typeorm';

import { Notificaciones } from '../entity/Notificaciones';
import { Representante } from '../entity/Representante';
import { Alumno } from '../entity/Alumno';
import { Curso } from '../entity/Curso';
import { AnLec } from '../entity/AnLec';
import { Profesor } from '../entity/Profesor';

import {
  CambiarStatusNotificacionDto,
  CreateNotificacionDto,
  CursoMiniDto,
  CursoNotificacionesViewDto,
  NotificacionSimpleViewDto,
  NotificacionesPorRepresentanteDto,
  AlumnoNotificacionesViewDto,
  AnoLectivoNotificacionesViewDto,
  ProfesorMiniDto,
  UpdateNotificacionDto,
} from '../dto/notificacion.dto';

@Injectable()
export class NotificacionService {
  constructor(
    @InjectRepository(Notificaciones)
    private readonly notiRepo: Repository<Notificaciones>,
    @InjectRepository(Representante)
    private readonly repRepo: Repository<Representante>,
    @InjectRepository(Alumno)
    private readonly alumnoRepo: Repository<Alumno>,
    @InjectRepository(Curso)
    private readonly cursoRepo: Repository<Curso>,
    @InjectRepository(AnLec)
    private readonly anLecRepo: Repository<AnLec>,
    @InjectRepository(Profesor)
    private readonly profesorRepo: Repository<Profesor>,
  ) {}

  private today(): string {
    return new Date().toISOString().split('T')[0];
  }

  /* ===================
     CRUD básico
     =================== */

  async create(dto: CreateNotificacionDto): Promise<Notificaciones> {
    // Opcional: validar existencia de representante
    const rep = await this.repRepo.findOne({
      where: { rpCed: dto.rpCed, rpStatus: true },
    });
    if (!rep) {
      throw new NotFoundException(`Representante ${dto.rpCed} no encontrado`);
    }

    const noti = this.notiRepo.create({
      rpCed: dto.rpCed,
      almCed: dto.almCed ?? null,
      crsId: dto.crsId ?? null,
      prfCed: dto.prfCed ?? null,
      ntAsunto: dto.ntAsunto,
      ntDesc: dto.ntDesc,
      ntTipo: dto.ntTipo,
      ntFecha: dto.ntFecha,
      status: dto.status ?? true,
      createdAt: this.today(),
      updatedAt: null,
      deletedAt: null,
    });

    return this.notiRepo.save(noti);
  }

  async update(id: number, dto: UpdateNotificacionDto): Promise<Notificaciones> {
    const noti = await this.notiRepo.findOne({
      where: { ntId: id, deletedAt: IsNull() },
    });
    if (!noti) {
      throw new NotFoundException(`Notificación ${id} no encontrada`);
    }

    if (dto.rpCed !== undefined) noti.rpCed = dto.rpCed;
    if (dto.almCed !== undefined) noti.almCed = dto.almCed ?? null;
    if (dto.crsId !== undefined) noti.crsId = dto.crsId ?? null;
    if (dto.prfCed !== undefined) noti.prfCed = dto.prfCed ?? null;
    if (dto.ntAsunto !== undefined) noti.ntAsunto = dto.ntAsunto;
    if (dto.ntDesc !== undefined) noti.ntDesc = dto.ntDesc;
    if (dto.ntTipo !== undefined) noti.ntTipo = dto.ntTipo;
    if (dto.ntFecha !== undefined) noti.ntFecha = dto.ntFecha;
    if (dto.status !== undefined) noti.status = dto.status;

    noti.updatedAt = this.today();

    return this.notiRepo.save(noti);
  }

  async delete(id: number): Promise<void> {
    const noti = await this.notiRepo.findOne({
      where: { ntId: id, deletedAt: IsNull() },
    });
    if (!noti) {
      throw new NotFoundException(`Notificación ${id} no encontrada`);
    }

    noti.deletedAt = this.today();
    await this.notiRepo.save(noti);
  }

  /* ===================
     Cambio de status
     =================== */

  async cambiarStatus(
    id: number,
    dto: CambiarStatusNotificacionDto,
  ): Promise<Notificaciones> {
    const noti = await this.notiRepo.findOne({
      where: { ntId: id, deletedAt: IsNull() },
    });
    if (!noti) {
      throw new NotFoundException(`Notificación ${id} no encontrada`);
    }

    noti.status = dto.status;
    noti.updatedAt = this.today();

    return this.notiRepo.save(noti);
  }

  /* ===================
     GET por representante
     =================== */

  private mapNotificacionSimple(n: Notificaciones): NotificacionSimpleViewDto {
    return {
      ntId: n.ntId,
      ntAsunto: n.ntAsunto,
      ntDesc: n.ntDesc,
      status: n.status,
      fecha: n.ntFecha,
    };
  }

  async getPorRepresentante(
    rpCed: string,
  ): Promise<NotificacionesPorRepresentanteDto> {
    // Validar representante
    const rep = await this.repRepo.findOne({
      where: { rpCed, rpStatus: true },
    });
    if (!rep) {
      throw new NotFoundException(`Representante ${rpCed} no encontrado`);
    }

    // 1) Notificaciones globales (nt_tipo = true)
    const globalRows = await this.notiRepo.find({
      where: { rpCed, ntTipo: true, deletedAt: IsNull() },
      order: { ntFecha: 'DESC' },
    });

    // Evitar duplicados (por si hay una por cada hijo)
    const globalesMap = new Map<string, NotificacionSimpleViewDto>();
    for (const n of globalRows) {
      const key = `${n.ntAsunto}-${n.ntDesc}-${n.ntFecha}`;
      if (!globalesMap.has(key)) {
        globalesMap.set(key, this.mapNotificacionSimple(n));
      }
    }
    const globales = Array.from(globalesMap.values());

    // 2) Notificaciones por curso/alumno (nt_tipo = false)
    const cursoRows = await this.notiRepo.find({
      where: { rpCed, ntTipo: false, deletedAt: IsNull() },
      order: { ntFecha: 'DESC' },
    });

    if (cursoRows.length === 0) {
      return {
        globales,
        alumnos: [],
      };
    }

    // ... resto del método getPorRepresentante sin cambios ...
    // (Solo añadimos ntAsunto en mapNotificacionSimple, así que todo lo demás sigue funcionando)
    // [lo puedes dejar exactamente como ya lo tienes]

    // Obtener alumnos y cursos involucrados
    const almCeds = Array.from(
      new Set(cursoRows.map((n) => n.almCed).filter((x): x is string => !!x)),
    );
    const crsIds = Array.from(
      new Set(
        cursoRows
          .map((n) => n.crsId)
          .filter((x): x is number => x !== null && x !== undefined),
      ),
    );

    const alumnos = await this.alumnoRepo.find({
      where: { almCed: In(almCeds), almStatus: true },
    });
    const cursos = await this.cursoRepo.find({
      where: { crsId: In(crsIds), status: true },
      relations: ['anLd', 'prfCed2'],
    });

    const alumnosMap = new Map<string, Alumno>();
    alumnos.forEach((a) => alumnosMap.set(a.almCed, a));

    const cursosMap = new Map<number, Curso>();
    cursos.forEach((c) => cursosMap.set(c.crsId, c));

    const alumnosResultMap = new Map<
      string,
      {
        dto: AlumnoNotificacionesViewDto;
        anosMap: Map<
          number,
          {
            dto: AnoLectivoNotificacionesViewDto;
            cursosMap: Map<number, CursoNotificacionesViewDto>;
          }
        >;
      }
    >();

    for (const n of cursoRows) {
      if (!n.almCed || !n.crsId) continue;

      const alumno = alumnosMap.get(n.almCed);
      const curso = cursosMap.get(n.crsId);
      if (!alumno || !curso || !curso.anLd) continue;

      const anLec = curso.anLd as AnLec;
      const profesor = curso.prfCed2 as Profesor | null;

      let alumnoEntry = alumnosResultMap.get(alumno.almCed);
      if (!alumnoEntry) {
        const alumnoDto: AlumnoNotificacionesViewDto = {
          id: alumno.almCed,
          nombre: alumno.almNombre,
          apellido: alumno.almApellido,
          foto: alumno.almFoto ?? undefined,
          anosLectivos: [],
        };
        alumnoEntry = {
          dto: alumnoDto,
          anosMap: new Map(),
        };
        alumnosResultMap.set(alumno.almCed, alumnoEntry);
      }

      let anoEntry = alumnoEntry.anosMap.get(anLec.anLdId);
      if (!anoEntry) {
        const anoDto: AnoLectivoNotificacionesViewDto = {
          id: anLec.anLdId,
          descripcion: anLec.anLdDesc,
          cursos: [],
        };
        anoEntry = {
          dto: anoDto,
          cursosMap: new Map(),
        };
        alumnoEntry.anosMap.set(anLec.anLdId, anoEntry);
      }

      let cursoEntry = anoEntry.cursosMap.get(curso.crsId);
      if (!cursoEntry) {
        const profesorDto: ProfesorMiniDto | null = profesor
          ? {
              id: profesor.prfCed,
              nombre: profesor.prfNombre,
              apellido: profesor.prfApellido,
              imagenUrl: profesor.prfFotoUrl ?? undefined,
            }
          : null;

        const cursoDto: CursoMiniDto = {
          id: curso.crsId,
          nombre: curso.crsNombre,
          descripcion: curso.crsDesc,
        };

        cursoEntry = {
          curso: cursoDto,
          profesor: profesorDto,
          notificaciones: [],
        };

        anoEntry.cursosMap.set(curso.crsId, cursoEntry);
      }

      cursoEntry.notificaciones.push(this.mapNotificacionSimple(n));
    }

    const alumnosFinal: AlumnoNotificacionesViewDto[] = [];

    for (const { dto: alumnoDto, anosMap } of alumnosResultMap.values()) {
      alumnoDto.anosLectivos = Array.from(anosMap.values()).map((anoEntry) => {
        const anoDto = anoEntry.dto;
        anoDto.cursos = Array.from(anoEntry.cursosMap.values());
        return anoDto;
      });

      alumnosFinal.push(alumnoDto);
    }

    return {
      globales,
      alumnos: alumnosFinal,
    };
  }
}
