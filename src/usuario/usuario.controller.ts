import { Controller, Delete, Get, Post, Put } from "@nestjs/common";
import { UsuarioService } from "./usuario.service.js";

@Controller()
export class UsuarioController{
    // injeccion de dependencias, en la clase usuariosController lo primero que se va ejecutar va ser el contructor
    constructor(private readonly usService: UsuarioService){  

    } 

    @Get("/usuario")
    funListar(){
        return this.usService.listar();
    }

    @Post("/usuario")
    funGuardar(){
        return this.usService.guardar();
    }

    @Get("/usuario/:id")
    funMostrar(){
        return this.usService.mostrar();
    }

    @Put("/usuario/:id")
    funMModificar(){
        return this.usService.modificar();
    }

    @Delete("/usuario/:id")
    funEliminar(){
        return this.usService.eliminar();
    }

}