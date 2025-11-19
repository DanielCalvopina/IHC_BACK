import { Column, Entity, Index, OneToMany } from "typeorm";
import { AlmCurs } from "./AlmCurs";
import { PrsAlm } from "./PrsAlm";

@Index("pk_alumno", ["almCed"], { unique: true })
@Index("alumno_pk", ["almCed"], { unique: true })
@Entity("alumno", { schema: "public" })
export class Alumno {
  @Column("character varying", { primary: true, name: "alm_ced", length: 13 })
  almCed: string;

  @Column("character varying", { name: "alm_nombre", length: 60 })
  almNombre: string;

  @Column("character varying", { name: "alm_apellido", length: 60 })
  almApellido: string;

  @Column("boolean", { name: "alm_status" })
  almStatus: boolean;

  @Column("date", { name: "created_at" })
  createdAt: string;

  @Column("date", { name: "updated_at", nullable: true })
  updatedAt: string | null;

  @Column("date", { name: "deleted_at", nullable: true })
  deletedAt: string | null;

  @Column("character varying", {
    name: "alm_foto",
    nullable: true,
    length: 255,
  })
  almFoto: string | null;

  @OneToMany(() => AlmCurs, (almCurs) => almCurs.almCed2)
  almCurs: AlmCurs[];

  @OneToMany(() => PrsAlm, (prsAlm) => prsAlm.almCed2)
  prsAlms: PrsAlm[];
}
