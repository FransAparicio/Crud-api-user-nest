import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("marcas")
export class Marca {

    @PrimaryGeneratedColumn()
    id: number;

    @Column({ unique: true, length: 80 })
    nombre: string;

    @Column({ length: 200 })
    descripcion: string;

    @Column({ default: true })
    estatus: boolean;
}
