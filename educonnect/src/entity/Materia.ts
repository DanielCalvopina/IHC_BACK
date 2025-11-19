import {
  Column,
  Entity,
  Index,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Curso } from "./Curso";

@Index("materia_pk", ["mtId"], { unique: true })
@Index("pk_materia", ["mtId"], { unique: true })
@Entity("materia", { schema: "public" })
export class Materia {
  @PrimaryGeneratedColumn({ type: "integer", name: "mt_id" })
  mtId: number;

  @Column("character varying", { name: "mt_desc", length: 255 })
  mtDesc: string;

  @Column("boolean", { name: "mt_status" })
  mtStatus: boolean;

  @Column("date", { name: "created_at" })
  createdAt: string;

  @Column("date", { name: "updated_at", nullable: true })
  updatedAt: string | null;

  @Column("date", { name: "deleted_at", nullable: true })
  deletedAt: string | null;

  @OneToMany(() => Curso, (curso) => curso.mt)
  cursos: Curso[];
}
