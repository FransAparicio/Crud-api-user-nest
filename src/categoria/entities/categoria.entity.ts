import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm"
import { Producto } from "../../producto/entities/producto.entity.js"

@Entity("categorias")
export class Categoria{

    @PrimaryGeneratedColumn()
    id: number

    @Column({ unique: true, length: 80 })
    nombre: string

    @Column({ nullable: true })
    descripcion: string

    @Column({ default: true })
    status: boolean

    // Una categoría agrupa muchos productos
    @OneToMany(() => Producto, (producto) => producto.categoria)
    productos: Producto[]
}
