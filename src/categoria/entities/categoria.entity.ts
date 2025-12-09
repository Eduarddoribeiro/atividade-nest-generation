import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Produto } from "../../produto/entities/produto.entity";

@Entity("tb_categoria")
export class Categoria {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ length: 100})
    nome: string;

    @Column({length: 255, nullable: false})
    tipo: string;

    @OneToMany(() => Produto, (produto) => produto.categoria)
    produtos: Produto[];
}
