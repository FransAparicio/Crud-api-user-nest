import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm"
import { Categoria } from "../../categoria/entities/categoria.entity.js"
import { Marca } from "../../marca/entities/marca.entity.js"

@Entity("productos")
export class Producto{

    @PrimaryGeneratedColumn()
    id: number

    @Column()
    sku: string

    @Column()
    nombre: string

    @Column({ nullable: true })
    descripcion: string

    @Column("numeric", { precision: 10, scale: 2 })
    precio: number

    @Column()
    stock: number

    @Column({ nullable: true })
    imagen: string

    @Column()  
    status: boolean

    // Si se elimina la categoría, el producto queda sin categoría
    @ManyToOne(() => Categoria, (categoria) => categoria.productos, {
        nullable: true,
        onDelete: "SET NULL",
    })
    
    @JoinColumn({ name: "categoriaId" })
    categoria: Categoria

    @Column({ nullable: true })
    categoriaId: number

    // Si se elimina la marca, el producto queda sin marca
    @ManyToOne(() => Marca, (marca) => marca.productos, {
        nullable: true,
        onDelete: "SET NULL",
    })
    
    @JoinColumn({ name: "marcaId" })
    marca: Marca

    @Column({ nullable: true })
    marcaId: number
}
