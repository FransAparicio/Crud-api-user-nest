import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put } from "@nestjs/common";
import { CategoriaService } from "./categoria.service.js";
import { CreateCategoriaDto } from "./dto/create-categoria.dto.js";
import { UpdateCategoriaDto } from "./dto/update-categoria.dto.js";

@Controller("categoria")
export class CategoriaController{

    constructor(
        private categoriaService: CategoriaService
    ){}

    @Get()
    fnListar(){
        return this.categoriaService.listar();
    }

    @Post()
    fnGuardar(@Body() datos: CreateCategoriaDto){
        return this.categoriaService.guardar(datos);
    }

    @Get(":id")
    fnMostrar(@Param("id", ParseIntPipe) id: number){
        return this.categoriaService.mostrar(id);
    }

    @Put(":id")
    fnModificar(@Param("id", ParseIntPipe) id: number, @Body() datos: UpdateCategoriaDto){
        return this.categoriaService.modificar(id, datos);
    }

    @Delete(":id")
    fnEliminar(@Param("id", ParseIntPipe) id: number){
        return this.categoriaService.eliminar(id);
    }
}
