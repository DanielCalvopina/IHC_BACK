import {
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  OneToMany
} from 'typeorm';
import { Materia } from './materia.entity';
import { Profesor } from './profesor.entity';
import { AnlLec } from './an_lec.entity';
import { AlmCurs } from './alm_curs.entity';
@Entity('curso')
export class Curso {
  @PrimaryGeneratedColumn()
  crs_id: number;

  @ManyToOne(() => Materia, (m) => m.cursos, { nullable: false })
  @JoinColumn({ name: 'mt_id', referencedColumnName: 'mt_id' })
  materia: Materia;

  @ManyToOne(() => Profesor, (p) => p.cursos, { nullable: false })
  @JoinColumn({ name: 'prf_ced', referencedColumnName: 'prf_ced' })
  profesor: Profesor;
  
  @ManyToOne(() => AnlLec, (p) => p.anlLec, { nullable: false })
  @JoinColumn({ name: 'prf_ced', referencedColumnName: 'prf_ced' })
  anlLec: AnlLec;

  @Column({ type: 'varchar', length: 255 })
  csr_name: string;
    
  @Column({ type: 'varchar', length: 255 })
  crs_desc: boolean;
  
  @CreateDateColumn({ type: 'timestamp' })
  created_at: Date;
  
  @UpdateDateColumn({ type: 'timestamp', nullable: true })
  updated_at: Date | null;
  
  @DeleteDateColumn({ type: 'timestamp', nullable: true })
  deleted_at: Date | null;

  @OneToMany(() => AlmCurs, (aL) => aL.curso)
  almCurso: AlmCurs[];
}
