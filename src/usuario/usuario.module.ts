import { Module } from "@nestjs/common";
import { UsuarioController } from "./usuario.controller.js";
import { UsuarioService } from "./usuario.service.js";

@Module({
    imports: [],
    controllers: [UsuarioController],
    providers: [UsuarioService],
})

export class UsuarioModule{

}