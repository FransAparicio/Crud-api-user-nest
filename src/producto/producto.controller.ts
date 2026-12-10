import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put } from "@nestjs/common";
import { ProductoService } from "./producto.service.js";
import { Producto } from "./entities/producto.entity.js";

@Controller()
export class ProductoController{

    constructor(
       private productoService: ProductoService 
    ){

    }

    @Get("/producto")
    funListar(){
        return this.productoService.listar();
    }

    @Post("/producto")
    fnGuardar(@Body() datos: Partial<Producto>){
        return this.productoService.guardar(datos);
    }

    @Get("/producto/:id")
    fnMostrar(@Param('id', ParseIntPipe) id: number){
        return this.productoService.mostrar(id);
    }

    @Put("/producto/:id")
    fnModificar(@Param('id', ParseIntPipe) id: number, @Body() datos: Partial<Producto>){
        return this.productoService.modificar(id, datos);
    }

    @Delete("/producto/:id")
    fnEliminar(@Param('id', ParseIntPipe) id: number){
        return this.productoService.eliminar(id);
    }

}
