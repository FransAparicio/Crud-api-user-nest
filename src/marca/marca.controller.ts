import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { MarcaService } from "./marca.service.js";
import { CreateMarcaDto } from "./dto/create-marca.dto.js";
import { UpdateMarcaDto } from "./dto/update-marca.dto.js";

@ApiTags("marcas")
@Controller("marca")
export class MarcaController{

    constructor(
        private marcaService: MarcaService
    ){}

    @Get()
    fnListar(){
        return this.marcaService.listar();
    }

    @Post()
    fnGuardar(@Body() datos: CreateMarcaDto){
        return this.marcaService.guardar(datos);
    }

    @Get(":id")
    fnMostrar(@Param("id", ParseIntPipe) id: number){
        return this.marcaService.mostrar(id);
    }

    @Put(":id")
    fnModificar(@Param("id", ParseIntPipe) id: number, @Body() datos: UpdateMarcaDto){
        return this.marcaService.modificar(id, datos);
    }

    @Delete(":id")
    fnEliminar(@Param("id", ParseIntPipe) id: number){
        return this.marcaService.eliminar(id);
    }
}
