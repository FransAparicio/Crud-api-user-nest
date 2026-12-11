import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm"
import { Producto } from "../../producto/entities/producto.entity.js"

@Entity("marcas")
export class Marca{

    @PrimaryGeneratedColumn()
    id: number

    @Column({ unique: true, length: 80 })
    nombre: string

    @Column({ nullable: true, length: 255 })
    descripcion: string

    @Column({ default: true })
    status: boolean

    // Una marca agrupa muchos productos
    @OneToMany(() => Producto, (producto) => producto.marca)
    productos: Producto[]
}
