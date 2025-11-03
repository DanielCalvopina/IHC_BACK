import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  OneToMany,
  ManyToOne,
  JoinColumn
} from 'typeorm';
import { AlmCurs } from './alm_curs.entity';
import { Categoria } from './categoria.entity';

@Entity('nota')
export class Nota {
  @PrimaryGeneratedColumn()
  nt_id: number;

  @Column({ type: 'float'})
  nt_valor: number;

  @CreateDateColumn({type:'timestamp'})
  created_at: Date;

  @UpdateDateColumn({type:'timestamp',nullable: true})
  updated_at: Date | null;

  @DeleteDateColumn({ type:'timestamp',nullable: true })
  deleted_at: Date | null;

  @ManyToOne(() => AlmCurs, (aL) => aL.almCurs, { nullable: false })
  @JoinColumn({ name: 'alm_cur_id', referencedColumnName: 'alm_cur_id' })
  almCurs: AlmCurs;

  @ManyToOne(() => Categoria, (ct) => ct.categoria, { nullable: false })
  @JoinColumn({ name: 'alm_cur_id', referencedColumnName: 'alm_cur_id' })
  categoria: Categoria;

}
