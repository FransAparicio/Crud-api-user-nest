import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { ProductoController } from "./producto.controller.js";
import { ProductoService } from "./producto.service.js";
import { Producto } from "./entities/producto.entity.js";

@Module({
    imports: [TypeOrmModule.forFeature([Producto])], // Aqui se Registra la Entidad/entities
    controllers: [ProductoController], // Aqui se Registra los Controladores
    providers: [ProductoService], // Aqui se Registra los Servicios
})

export class ProductoModule{

}
