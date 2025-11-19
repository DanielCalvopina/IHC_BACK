// src/controller/curso.controller.ts
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  ParseIntPipe,
} from '@nestjs/common';
import { CursoService } from '../service/curso.service';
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
} from '../dto/curso.dto';
import { Curso } from '../entity/Curso';
import { AlmCurs } from '../entity/AlmCurs';
import { Categoria } from '../entity/Categoria';
import { Nota } from '../entity/Nota';
import { Asistencia } from '../entity/Asistencia';

@Controller('curso')
export class CursoController {
  constructor(private readonly cursoService: CursoService) {}

  /* ======= CURSO ======= */

  @Post()
  createCurso(@Body() dto: CreateCursoDto): Promise<Curso> {
    return this.cursoService.createCurso(dto);
  }

  @Get()
  findAllCursos(): Promise<Curso[]> {
    return this.cursoService.findAllCursos();
  }

  @Get(':id')
  findCursoById(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<Curso> {
    return this.cursoService.findCursoById(id);
  }

  @Patch(':id')
  updateCurso(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateCursoDto,
  ): Promise<Curso> {
    return this.cursoService.updateCurso(id, dto);
  }

  @Delete(':id')
  deleteCurso(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.cursoService.deleteCurso(id);
  }

  /* ======= ALM_CURS (alumno-curso) ======= */

  @Post('alumno')
  asignarAlumnoACurso(@Body() dto: CreateAlmCursDto): Promise<AlmCurs> {
    return this.cursoService.asignarAlumnoACurso(dto);
  }

  @Patch('alumno/:id')
  actualizarAlmCurs(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateAlmCursDto,
  ): Promise<AlmCurs> {
    return this.cursoService.actualizarAlmCurs(id, dto);
  }

  @Delete('alumno/:id')
  eliminarAlmCurs(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.cursoService.eliminarAlmCurs(id);
  }

  /* ======= CATEGORIA ======= */

  @Post('categoria')
  crearCategoria(@Body() dto: CreateCategoriaDto): Promise<Categoria> {
    return this.cursoService.crearCategoria(dto);
  }

  @Get('categoria')
  listarCategorias(): Promise<Categoria[]> {
    return this.cursoService.listarCategorias();
  }

  @Patch('categoria/:id')
  actualizarCategoria(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateCategoriaDto,
  ): Promise<Categoria> {
    return this.cursoService.actualizarCategoria(id, dto);
  }

  @Delete('categoria/:id')
  eliminarCategoria(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.cursoService.eliminarCategoria(id);
  }

  /* ======= NOTA ======= */

  @Post('nota')
  crearNota(@Body() dto: CreateNotaDto): Promise<Nota> {
    return this.cursoService.crearNota(dto);
  }

  @Patch('nota/:id')
  actualizarNota(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateNotaDto,
  ): Promise<Nota> {
    return this.cursoService.actualizarNota(id, dto);
  }

  @Delete('nota/:id')
  eliminarNota(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.cursoService.eliminarNota(id);
  }

  /* ======= ASISTENCIA ======= */

  @Post('asistencia')
  crearAsistencia(@Body() dto: CreateAsistenciaDto): Promise<Asistencia> {
    return this.cursoService.crearAsistencia(dto);
  }

  @Patch('asistencia/:id')
  actualizarAsistencia(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateAsistenciaDto,
  ): Promise<Asistencia> {
    return this.cursoService.actualizarAsistencia(id, dto);
  }

  @Delete('asistencia/:id')
  eliminarAsistencia(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<void> {
    return this.cursoService.eliminarAsistencia(id);
  }

  /* ======= DETALLE DE CURSOS POR ALUMNO ======= */

  // GET /curso/alumno/0102030405/detalle
  @Get('alumno/:cedula/detalle')
  getCursosDetallePorAlumno(
    @Param('cedula') cedula: string,
  ): Promise<AlumnoCursosDetalleDto> {
    return this.cursoService.getCursosDetallePorAlumno(cedula);
  }
}
