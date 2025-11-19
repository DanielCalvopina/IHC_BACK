import { Column, Entity, Index, OneToMany } from "typeorm";
import { Notificaciones } from "./Notificaciones";
import { PrsAlm } from "./PrsAlm";

@Index("pk_representante", ["rpCed"], { unique: true })
@Index("representante_pk", ["rpCed"], { unique: true })
@Entity("representante", { schema: "public" })
export class Representante {
  @Column("character varying", { primary: true, name: "rp_ced", length: 13 })
  rpCed: string;

  @Column("character varying", { name: "rp_nombre", length: 60 })
  rpNombre: string;

  @Column("character varying", { name: "rp_apellido", length: 60 })
  rpApellido: string;

  @Column("character varying", { name: "rp_correo", length: 60 })
  rpCorreo: string;

  @Column("character varying", { name: "rp_numero", length: 15 })
  rpNumero: string;

  @Column("character varying", { name: "rp_pass", length: 60 })
  rpPass: string;

  @Column("boolean", { name: "rp_status" })
  rpStatus: boolean;

  @Column("date", { name: "created_at" })
  createdAt: string;

  @Column("date", { name: "updated_at", nullable: true })
  updatedAt: string | null;

  @Column("date", { name: "deleted_at", nullable: true })
  deletedAt: string | null;

  @Column("character varying", { name: "rp_foto", nullable: true, length: 255 })
  rpFoto: string | null;

  @OneToMany(() => Notificaciones, (notificaciones) => notificaciones.rpCed2)
  notificaciones: Notificaciones[];

  @OneToMany(() => PrsAlm, (prsAlm) => prsAlm.rpCed2)
  prsAlms: PrsAlm[];
}
