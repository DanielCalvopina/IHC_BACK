import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { AlmCurs } from "./AlmCurs";
import { Categoria } from "./Categoria";

@Index("relationship_11_fk", ["almCurId"], {})
@Index("relationship_13_fk", ["ctId"], {})
@Index("nota_pk", ["ntId"], { unique: true })
@Index("pk_nota", ["ntId"], { unique: true })
@Entity("nota", { schema: "public" })
export class Nota {
  @PrimaryGeneratedColumn({ type: "integer", name: "nt_id" })
  ntId: number;

  @Column("integer", { name: "alm_cur_id" })
  almCurId: number;

  @Column("integer", { name: "ct_id" })
  ctId: number;

  @Column("double precision", {
    name: "nt_valor",
    nullable: true,
    precision: 53,
  })
  ntValor: number | null;

  @Column("date", { name: "created_at" })
  createdAt: string;

  @Column("date", { name: "updated_at", nullable: true })
  updatedAt: string | null;

  @Column("date", { name: "deleted_at", nullable: true })
  deletedAt: string | null;

  @Column("numeric", { name: "mestre" })
  mestre: string;

  @Column("numeric", { name: "unidad" })
  unidad: string;

  @ManyToOne(() => AlmCurs, (almCurs) => almCurs.notas, {
    onDelete: "RESTRICT",
    onUpdate: "RESTRICT",
  })
  @JoinColumn([{ name: "alm_cur_id", referencedColumnName: "almCurId" }])
  almCur: AlmCurs;

  @ManyToOne(() => Categoria, (categoria) => categoria.notas, {
    onDelete: "RESTRICT",
    onUpdate: "RESTRICT",
  })
  @JoinColumn([{ name: "ct_id", referencedColumnName: "ctId" }])
  ct: Categoria;
}
