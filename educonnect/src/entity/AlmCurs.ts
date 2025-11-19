import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Alumno } from "./Alumno";
import { Curso } from "./Curso";
import { Asistencia } from "./Asistencia";
import { Nota } from "./Nota";

@Index("relationship_4_fk", ["almCed"], {})
@Index("alm_curs_pk", ["almCurId"], { unique: true })
@Index("pk_alm_curs", ["almCurId"], { unique: true })
@Index("relationship_14_fk", ["crsId"], {})
@Entity("alm_curs", { schema: "public" })
export class AlmCurs {
  @PrimaryGeneratedColumn({ type: "integer", name: "alm_cur_id" })
  almCurId: number;

  @Column("integer", { name: "crs_id" })
  crsId: number;

  @Column("character varying", { name: "alm_ced", length: 13 })
  almCed: string;

  @Column("boolean", { name: "status" })
  status: boolean;

  @Column("character varying", { name: "alm_cur_desc", length: 255 })
  almCurDesc: string;

  @ManyToOne(() => Alumno, (alumno) => alumno.almCurs, {
    onDelete: "RESTRICT",
    onUpdate: "RESTRICT",
  })
  @JoinColumn([{ name: "alm_ced", referencedColumnName: "almCed" }])
  almCed2: Alumno;

  @ManyToOne(() => Curso, (curso) => curso.almCurs, {
    onDelete: "RESTRICT",
    onUpdate: "RESTRICT",
  })
  @JoinColumn([{ name: "crs_id", referencedColumnName: "crsId" }])
  crs: Curso;

  @OneToMany(() => Asistencia, (asistencia) => asistencia.almCur)
  asistencias: Asistencia[];

  @OneToMany(() => Nota, (nota) => nota.almCur)
  notas: Nota[];
}
