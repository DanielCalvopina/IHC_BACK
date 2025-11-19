import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Alumno } from "./Alumno";
import { Representante } from "./Representante";

@Index("relationship_15_fk", ["almCed"], {})
@Index("prs_alm_pk", ["prsAlmId"], { unique: true })
@Index("pk_prs_alm", ["prsAlmId"], { unique: true })
@Index("relationship_16_fk", ["rpCed"], {})
@Entity("prs_alm", { schema: "public" })
export class PrsAlm {
  @Column("character varying", { name: "alm_ced", length: 13 })
  almCed: string;

  @Column("character varying", { name: "rp_ced", length: 13 })
  rpCed: string;

  @PrimaryGeneratedColumn({ type: "integer", name: "prs_alm_id" })
  prsAlmId: number;

  @ManyToOne(() => Alumno, (alumno) => alumno.prsAlms, {
    onDelete: "RESTRICT",
    onUpdate: "RESTRICT",
  })
  @JoinColumn([{ name: "alm_ced", referencedColumnName: "almCed" }])
  almCed2: Alumno;

  @ManyToOne(() => Representante, (representante) => representante.prsAlms, {
    onDelete: "RESTRICT",
    onUpdate: "RESTRICT",
  })
  @JoinColumn([{ name: "rp_ced", referencedColumnName: "rpCed" }])
  rpCed2: Representante;
}
