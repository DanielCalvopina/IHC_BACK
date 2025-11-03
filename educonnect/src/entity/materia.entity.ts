import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  OneToMany,
} from 'typeorm';
import { Curso } from './curso.entity';

@Entity('materia')
export class Materia {
  @PrimaryGeneratedColumn()
  mt_id: number;

  @Column({ type: 'varchar', length: 255 })
  mt_desc: string;

  @Column({ type: 'boolean', default: true })
  mt_status: boolean;

  @CreateDateColumn({ type: 'timestamp' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamp', nullable: true })
  updated_at: Date | null;

  @DeleteDateColumn({ type: 'timestamp', nullable: true })
  deleted_at: Date | null;

  // Inversa de ManyToOne en Curso: curso.materia
  @OneToMany(() => Curso, (c) => c.materia)
  cursos: Curso[];
}
