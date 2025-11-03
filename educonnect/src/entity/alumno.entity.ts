import {
  Entity,
  PrimaryColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  OneToMany,
} from 'typeorm';
import { AlmCurs } from './alm_curs.entity';


@Entity('alumno')
export class Alumno {
  @PrimaryColumn({ type: 'varchar', length: 13 })
  alm_ced: string;

  @Column({ type: 'varchar', length: 60 })
  alm_nombre: string;

  @Column({ type: 'varchar', length: 60 })
  alm_apellido: string;

  @Column({ type: 'boolean', default: true })
  alm_status: boolean;

  @CreateDateColumn({type:'timestamp'})
  created_at: Date;

  @UpdateDateColumn({type:'timestamp',nullable: true})
  updated_at: Date | null;

  @DeleteDateColumn({ type:'timestamp',nullable: true })
  deleted_at: Date | null;
  
  @OneToMany(() => AlmCurs, (aL) => aL.alumno)
  almCurso: AlmCurs[];
}
