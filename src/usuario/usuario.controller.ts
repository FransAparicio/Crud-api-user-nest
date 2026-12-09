import { Body, Controller, Delete, Get, Param, Post, Put } from "@nestjs/common";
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
    funGuardar(@Body() datos: any){
        return this.usService.guardar(datos);
    }

    @Get("/usuario/:id")
    funMostrar(@Param("id") id: number){
        return this.usService.mostrar(id);
    }

    @Put("/usuario/:id")
    funModificar(@Param("id") id: number, @Body() datos: any){
        return this.usService.modificar(id, datos);
    }

    @Delete("/usuario/:id")
    funEliminar(@Param("id") id: number){
        return this.usService.eliminar(id);
    }

}