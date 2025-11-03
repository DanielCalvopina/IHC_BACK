import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  OneToMany,
} from 'typeorm';
import { Nota } from './nota.entity';


@Entity('categoria')
export class Categoria {
  @PrimaryGeneratedColumn()
  ct_id: number;

  @Column({ type: 'varchar', length: 255 })
  ct_desc: string;

  @Column({ type: 'boolean', default: true })
  status: boolean;

  @CreateDateColumn({type:'timestamp'})
  created_at: Date;

  @UpdateDateColumn({type:'timestamp',nullable: true})
  updated_at: Date | null;

  @DeleteDateColumn({ type:'timestamp',nullable: true })
  deleted_at: Date | null;
  
  @OneToMany(() => Nota, (nt) => nt.categoria)
  categoria: Categoria[];
}
