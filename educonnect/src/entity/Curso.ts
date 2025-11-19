import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { AlmCurs } from "./AlmCurs";
import { AnLec } from "./AnLec";
import { Materia } from "./Materia";
import { Profesor } from "./Profesor";

@Index("relationship_12_fk", ["anLdId"], {})
@Index("pk_curso", ["crsId"], { unique: true })
@Index("curso_pk", ["crsId"], { unique: true })
@Index("relationship_9_fk", ["mtId"], {})
@Index("relationship_3_fk", ["prfCed"], {})
@Entity("curso", { schema: "public" })
export class Curso {
  @Column("integer", { name: "an_ld_id" })
  anLdId: number;

  @Column("integer", { name: "mt_id" })
  mtId: number;

  @PrimaryGeneratedColumn({ type: "integer", name: "crs_id" })
  crsId: number;

  @Column("character varying", { name: "prf_ced", nullable: true, length: 13 })
  prfCed: string | null;

  @Column("boolean", { name: "status" })
  status: boolean;

  @Column("character varying", { name: "crs_desc", length: 255 })
  crsDesc: string;

  @Column("character varying", { name: "crs_nombre", length: 255 })
  crsNombre: string;

  @Column("date", { name: "created_at", nullable: true })
  createdAt: string | null;

  @Column("date", { name: "updated_at", nullable: true })
  updatedAt: string | null;

  @Column("date", { name: "deleted_at", nullable: true })
  deletedAt: string | null;

  @OneToMany(() => AlmCurs, (almCurs) => almCurs.crs)
  almCurs: AlmCurs[];

  @ManyToOne(() => AnLec, (anLec) => anLec.cursos, {
    onDelete: "RESTRICT",
    onUpdate: "RESTRICT",
  })
  @JoinColumn([{ name: "an_ld_id", referencedColumnName: "anLdId" }])
  anLd: AnLec;

  @ManyToOne(() => Materia, (materia) => materia.cursos, {
    onDelete: "RESTRICT",
    onUpdate: "RESTRICT",
  })
  @JoinColumn([{ name: "mt_id", referencedColumnName: "mtId" }])
  mt: Materia;

  @ManyToOne(() => Profesor, (profesor) => profesor.cursos, {
    onDelete: "RESTRICT",
    onUpdate: "RESTRICT",
  })
  @JoinColumn([{ name: "prf_ced", referencedColumnName: "prfCed" }])
  prfCed2: Profesor;
}
