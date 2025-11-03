import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
} from 'typeorm';

@Entity('admin')
export class Admin {
  @PrimaryGeneratedColumn()
  ad_id: number;

  @Column({type:'varchar', length: 255 })
  ad_desc: string;

  @Column({type:'varchar', length: 255 })
  ad_usuario: string; 

  @Column({ type:'varchar',length: 255 })
  ad_pass: string;

  @CreateDateColumn({type:'timestamp'})
  created_at: Date;

  @UpdateDateColumn({type:'timestamp',nullable:true})
  updated_at: Date | null;

  @DeleteDateColumn({ type:'timestamp',nullable: true })
  deleted_at: Date | null;

  @Column({ type:'boolean',default: true })
  status: boolean;
}
