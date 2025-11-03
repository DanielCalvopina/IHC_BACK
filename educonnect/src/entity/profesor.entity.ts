import {
  Entity,
  PrimaryColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  OneToMany,
} from 'typeorm';
import { Curso } from './curso.entity';

@Entity('profesor')
export class Profesor {
  @PrimaryColumn({ type: 'varchar', length: 13 })
  prf_ced: string;

  @Column({ type: 'varchar', length: 60 })
  prf_nombre: string;

  @Column({ type: 'varchar', length: 60 })
  prf_apellido: string;

  @Column({ type: 'varchar', length: 60 })
  prf_correo: string;

  @Column({ type: 'varchar', length: 60 })
  prf_pss: string;

  @Column({ type: 'varchar', length: 60 })
  prf_numero: string;

  @Column({ type: 'boolean', default: true })
  prf_status: boolean;

  @CreateDateColumn({ type: 'timestamp' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamp', nullable: true })
  updated_at: Date | null;

  @DeleteDateColumn({ type: 'timestamp', nullable: true })
  deleted_at: Date | null;

  @OneToMany(() => Curso, (c) => c.profesor)
  cursos: Curso[];
}
