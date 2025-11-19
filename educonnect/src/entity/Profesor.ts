import { Column, Entity, Index, OneToMany } from "typeorm";
import { Curso } from "./Curso";

@Index("pk_profesor", ["prfCed"], { unique: true })
@Index("profesor_pk", ["prfCed"], { unique: true })
@Entity("profesor", { schema: "public" })
export class Profesor {
  @Column("character varying", { primary: true, name: "prf_ced", length: 13 })
  prfCed: string;

  @Column("character varying", { name: "prf_nombre", length: 60 })
  prfNombre: string;

  @Column("character varying", { name: "prf_apellido", length: 60 })
  prfApellido: string;

  @Column("character varying", { name: "prf_correo", length: 60 })
  prfCorreo: string;

  @Column("character varying", { name: "prf_numero", length: 60 })
  prfNumero: string;

  @Column("character varying", { name: "prf_pss", length: 60 })
  prfPss: string;

  @Column("boolean", { name: "prf_status" })
  prfStatus: boolean;

  @Column("date", { name: "created_at" })
  createdAt: string;

  @Column("date", { name: "updated_at", nullable: true })
  updatedAt: string | null;

  @Column("date", { name: "deleted_at", nullable: true })
  deletedAt: string | null;

  @Column("character varying", {
    name: "prf_foto_url",
    nullable: true,
    length: 255,
  })
  prfFotoUrl: string | null;

  @OneToMany(() => Curso, (curso) => curso.prfCed2)
  cursos: Curso[];
}
