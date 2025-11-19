import { Column, Entity, Index, PrimaryGeneratedColumn } from "typeorm";

@Index("admin_pk", ["adId"], { unique: true })
@Index("pk_admin", ["adId"], { unique: true })
@Entity("admin", { schema: "public" })
export class Admin {
  @PrimaryGeneratedColumn({ type: "integer", name: "ad_id" })
  adId: number;

  @Column("character varying", { name: "ad_desc", length: 255 })
  adDesc: string;

  @Column("character varying", { name: "ad_usuario", length: 255 })
  adUsuario: string;

  @Column("character varying", { name: "ad_pass", length: 255 })
  adPass: string;

  @Column("date", { name: "created_at" })
  createdAt: string;

  @Column("date", { name: "updated_at", nullable: true })
  updatedAt: string | null;

  @Column("date", { name: "deleted_at", nullable: true })
  deletedAt: string | null;

  @Column("boolean", { name: "status" })
  status: boolean;
}
