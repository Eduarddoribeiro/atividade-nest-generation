import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, UpdateDateColumn } from "typeorm";
import { Categoria } from "../../categoria/entities/categoria.entity";
import { IsNotEmpty } from "class-validator"; 


@Entity({name: "tb_produtos"})
export class Produto {
    @PrimaryGeneratedColumn()
    id: number;

    @IsNotEmpty()
    @Column({length: 100, nullable: false})
    nome: string;

    @Column({length: 1000, nullable: false})
    descricao: string;

    @Column({type: "decimal", precision: 10, scale: 2})
    preco: number;

    @Column({length: 5000, nullable: true})
    foto: string;

    @ManyToOne(() => Categoria, (categoria) => categoria.produtos, {
        onDelete: "CASCADE"
    })
    categoria: Categoria;
}