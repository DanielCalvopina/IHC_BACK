import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  ManyToOne,
  JoinColumn
} from 'typeorm';
import { AlmCurs } from './alm_curs.entity';

@Entity('asistencia')
export class Asistencia {
  @PrimaryGeneratedColumn()
  as_id: number;

  @Column({ type: 'boolean', default: true })
  as_asistio: boolean;

  @CreateDateColumn({type:'timestamp'})
  created_at: Date;

  @UpdateDateColumn({type:'timestamp',nullable: true})
  updated_at: Date | null;

  @DeleteDateColumn({ type:'timestamp',nullable: true })
  deleted_at: Date | null;

  @Column({ type: 'varchar', length: 255 })
  as_desc: string;

  @ManyToOne(() => AlmCurs, (aL) => aL.almCurs, { nullable: false })
  @JoinColumn({ name: 'alm_cur_id', referencedColumnName: 'alm_cur_id' })
  almCurs: AlmCurs;
}
