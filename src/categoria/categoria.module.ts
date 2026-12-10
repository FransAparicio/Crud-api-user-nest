import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { CategoriaController } from "./categoria.controller.js";
import { CategoriaService } from "./categoria.service.js";
import { Categoria } from "./entities/categoria.entity.js";

@Module({
    imports: [TypeOrmModule.forFeature([Categoria])], // Aqui se Registra la Entidad/entities
    controllers: [CategoriaController], // Aqui se Registra los Controladores
    providers: [CategoriaService], // Aqui se Registra los Servicios
})
export class CategoriaModule {}
