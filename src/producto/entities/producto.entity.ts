import { Column, Entity, PrimaryGeneratedColumn } from "typeorm"

@Entity("productos")
export class Producto{

    @PrimaryGeneratedColumn()
    id: number

    @Column()
    sku: string

    @Column()
    nombre: string

    @Column()
    descripcion: string

    @Column("numeric", { precision: 10, scale: 2 })
    precio: number

    @Column()
    stock: number

    @Column()
    imagen: string

    @Column()  
    status: boolean
}
