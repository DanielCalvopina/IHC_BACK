import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Representante } from "./Representante";

@Index("pk_notificaciones", ["ntId"], { unique: true })
@Index("notificaciones_pk", ["ntId"], { unique: true })
@Index("relationship_17_fk", ["rpCed"], {})
@Entity("notificaciones", { schema: "public" })
export class Notificaciones {
  @Column("character varying", { name: "alm_ced", nullable: true, length: 13 })
  almCed: string | null;

  @Column("character varying", { name: "rp_ced", length: 13 })
  rpCed: string;

  @PrimaryGeneratedColumn({ type: "integer", name: "nt_id" })
  ntId: number;

  @Column("character varying", { name: "nt_asunto", length: 255 })
  ntAsunto: string;

  @Column("character varying", { name: "nt_desc", length: 255 })
  ntDesc: string;

  /**
   * ✅ Columna actualizada: El tipo de dato en DB es 'boolean'.
   * Se asume que esta columna se utilizará ahora como indicador de estado (ej. leído, activo).
   */
  @Column("boolean", { name: "status" })
  status: boolean;

  @Column("date", { name: "created_at" })
  createdAt: string;

  @Column("date", { name: "updated_at", nullable: true })
  updatedAt: string | null;

  @Column("date", { name: "deleted_at", nullable: true })
  deletedAt: string | null;

  @Column("character varying", { name: "prf_ced", nullable: true, length: 13 })
  prfCed: string | null;

  @Column("date", { name: "nt_fecha" })
  ntFecha: string;

  @Column("integer", { name: "crs_id", nullable: true })
  crsId: number | null;

  @Column("boolean", { name: "nt_tipo" })
  ntTipo: boolean;

  @ManyToOne(
    () => Representante,
    (representante) => representante.notificaciones,
    { onDelete: "RESTRICT", onUpdate: "RESTRICT" }
  )
  @JoinColumn([{ name: "rp_ced", referencedColumnName: "rpCed" }])
  rpCed2: Representante;
}
