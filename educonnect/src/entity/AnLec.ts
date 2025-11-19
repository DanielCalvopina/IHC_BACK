import {
  Column,
  Entity,
  Index,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Curso } from "./Curso";

@Index("an_lec_pk", ["anLdId"], { unique: true })
@Index("pk_an_lec", ["anLdId"], { unique: true })
@Entity("an_lec", { schema: "public" })
export class AnLec {
  @PrimaryGeneratedColumn({ type: "integer", name: "an_ld_id" })
  anLdId: number;

  @Column("character varying", { name: "an_ld_desc", length: 30 })
  anLdDesc: string;

  @Column("date", { name: "created_at" })
  createdAt: string;

  @Column("date", { name: "deleted_at", nullable: true })
  deletedAt: string | null;

  @Column("boolean", { name: "status" })
  status: boolean;

  @Column("date", { name: "updated_at", nullable: true })
  updatedAt: string | null;

  @OneToMany(() => Curso, (curso) => curso.anLd)
  cursos: Curso[];
}
