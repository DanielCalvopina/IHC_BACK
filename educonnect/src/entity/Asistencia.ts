import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { AlmCurs } from "./AlmCurs";

@Index("relationship_10_fk", ["almCurId"], {})
@Index("asistencia_pk", ["asId"], { unique: true })
@Index("pk_asistencia", ["asId"], { unique: true })
@Entity("asistencia", { schema: "public" })
export class Asistencia {
  @PrimaryGeneratedColumn({ type: "integer", name: "as_id" })
  asId: number;

  @Column("integer", { name: "alm_cur_id" })
  almCurId: number;

  @Column("boolean", { name: "as_asistio" })
  asAsistio: boolean;

  @Column("date", { name: "as_dia" })
  asDia: string;

  @Column("date", { name: "created_at" })
  createdAt: string;

  @Column("date", { name: "updated_at", nullable: true })
  updatedAt: string | null;

  @Column("date", { name: "deleted_at", nullable: true })
  deletedAt: string | null;

  @Column("character varying", { name: "as_desc", length: 255 })
  asDesc: string;

  @Column("boolean", { name: "as_just", nullable: true })
  asJust: boolean | null;

  @Column("character varying", {
    name: "as_just_dec",
    nullable: true,
    length: 255,
  })
  asJustDec: string | null;

  @ManyToOne(() => AlmCurs, (almCurs) => almCurs.asistencias, {
    onDelete: "RESTRICT",
    onUpdate: "RESTRICT",
  })
  @JoinColumn([{ name: "alm_cur_id", referencedColumnName: "almCurId" }])
  almCur: AlmCurs;
}
