import { Body, Controller, Delete, Get, Param, Post, Put } from "@nestjs/common";
import { UsuarioService } from "./usuario.service.js";
import { CreateUsuarioDto } from "./dto/create-usuario.dto.js";
import { UpdateUsuarioDto } from "./dto/update-usuario.dto.js";

@Controller()
export class UsuarioController{
    // injeccion de dependencias, en la clase usuariosController lo primero que se va ejecutar va ser el contructor
    constructor(private userService: UsuarioService){  
        
    } 

    @Get("/usuario")
    funListar(){
        return this.userService.listar();
    }

    @Post("/usuario")
    funGuardar(@Body() datos: CreateUsuarioDto){
        return this.userService.guardar(datos);
    }

    @Get("/usuario/:id")
    funMostrar(@Param("id") id: number){
        return this.userService.mostrar(id);
    }

    @Put("/usuario/:id")
    funModificar(@Param("id") id: number, @Body() datos: UpdateUsuarioDto){
        return this.userService.modificar(id, datos);
    }

    @Delete("/usuario/:id")
    funEliminar(@Param("id") id: number){
        return this.userService.eliminar(id);
    }

}