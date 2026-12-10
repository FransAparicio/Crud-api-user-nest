import { Module } from "@nestjs/common";
import { UsuarioController } from "./usuario.controller.js";
import { UsuarioService } from "./usuario.service.js";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Usuario } from "./entities/usuario.entity.js";

@Module({
    imports: [TypeOrmModule.forFeature([Usuario])], // Aqui se Registra la Entidad/entities
    controllers: [UsuarioController], // Aqui se Registra los Controladores
    providers: [UsuarioService], // Aqui se Registra los Servicios
})

export class UsuarioModule{

}