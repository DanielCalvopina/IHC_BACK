// src/entity/alm_curs.entity.ts
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { Alumno } from './alumno.entity';
import { Curso } from './curso.entity';
import { Nota } from './nota.entity';
import { Asistencia } from './asistencia.entity';
@Entity('alm_curs')
export class AlmCurs {
  @PrimaryGeneratedColumn()
  alm_cur_id: number;

  @ManyToOne(() => Curso, (c) => c.almCurso, { nullable: false })
  @JoinColumn({ name: 'crs_id', referencedColumnName: 'crs_id' })
  curso: Curso;

  @ManyToOne(() => Alumno, (c) => c.almCurso, { nullable: false })
  @JoinColumn({ name: 'alm_ced', referencedColumnName: 'alm_ced' })
  alumno: Alumno;
  
  @Column({ type: 'boolean', default: true })
  status: boolean;

  @Column({ type: 'varchar', length: 255 })
  alm_cur_desc: string;

  @OneToMany(() => Nota, (nt) => nt.almCurs)
  almCurs: AlmCurs[];
  
  @OneToMany(() => Asistencia, (as) => as.almCurs)
  almCurs: AlmCurs[];
  
}

