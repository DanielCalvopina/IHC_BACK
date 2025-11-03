import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  DeleteDateColumn,
} from 'typeorm';
import { Curso } from './curso.entity';

@Entity('anl_lec')

export class AnlLec {
  @PrimaryGeneratedColumn()
  an_ld_id: number;

  @Column({ type: 'varchar', length: 30 })
  an_ld_desc: string;

  @Column({ type: 'boolean', default: true })
  status: boolean;

  @CreateDateColumn({ type: 'timestamp' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamp', nullable: true })
  updated_at: Date | null;

  @DeleteDateColumn({ type: 'timestamp', nullable: true })
  deleted_at: Date | null;

  @OneToMany(() => Curso, (c) => c.anlLec)
  anlLec: AnlLec[];
}
