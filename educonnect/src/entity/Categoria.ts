import {
  Column,
  Entity,
  Index,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Nota } from "./Nota";

@Index("categoria_pk", ["ctId"], { unique: true })
@Index("pk_categoria", ["ctId"], { unique: true })
@Entity("categoria", { schema: "public" })
export class Categoria {
  @PrimaryGeneratedColumn({ type: "integer", name: "ct_id" })
  ctId: number;

  @Column("character varying", { name: "ct_desc", length: 255 })
  ctDesc: string;

  @Column("date", { name: "created_at" })
  createdAt: string;

  @Column("date", { name: "updated_at", nullable: true })
  updatedAt: string | null;

  @Column("date", { name: "deleted_at", nullable: true })
  deletedAt: string | null;

  @Column("boolean", { name: "status" })
  status: boolean;

  @OneToMany(() => Nota, (nota) => nota.ct)
  notas: Nota[];
}
