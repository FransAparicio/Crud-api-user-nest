import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { Repository } from "typeorm";
import { Producto } from "./entities/producto.entity.js";
import { InjectRepository } from "@nestjs/typeorm";

@Injectable()
export class ProductoService{

    constructor(
        @InjectRepository(Producto)
        private productoRepository: Repository<Producto>    
    ){}

    // LISTAR PRODUCTOS
    async listar() {
        const productos = await this.productoRepository.find({
            relations: { categoria: true, marca: true },
        });

        return {
        success: true,
        message: "Productos obtenidos correctamente",
        data: productos,
        };
    }

    // REGISTRAR PRODUCTO
    async guardar(datos: any) {
        try {
        const producto = this.productoRepository.create(datos);
        const nuevoProducto = await this.productoRepository.save(producto);

        return {
            success: true,
            message: "Producto registrado correctamente",
            data: nuevoProducto,
        };
        } catch (error) {
        throw new BadRequestException({
            success: false,
            message: "No se pudo registrar el producto",
            error: error instanceof Error ? error.message : String(error),
        });
        }
    }


    // MOSTRAR PRODUCTO
    async mostrar(id: number) {
        const producto = await this.productoRepository.findOne({
            where: { id },
            relations: { categoria: true, marca: true },
        });

        if (!producto) {
        throw new NotFoundException({
            success: false,
            message: `No se encontró el producto con ID: ${id}`,
        });
        }

        return {
        success: true,
        message: "Producto obtenido correctamente",
        data: producto,
        };
    }

    // MODIFICAR PRODUCTO
    async modificar(id: number, datos: any) {
        const producto = await this.productoRepository.findOne({
        where: { id },
        });

        if (!producto) {
        throw new NotFoundException({
            success: false,
            message: `No se encontró el producto con ID: ${id}`,
        });
        }

        try {
        Object.assign(producto, datos);

        const productoActualizado =
            await this.productoRepository.save(producto);

        return {
            success: true,
            message: "Producto actualizado correctamente",
            data: productoActualizado,
        };
        } catch (error) {
        throw new BadRequestException({
            success: false,
            message: "No se pudo actualizar el producto",
            error: error instanceof Error ? error.message : String(error),
        });
        }
    }

    // ELIMINAR PRODUCTO
    async eliminar(id: number) {
        const producto = await this.productoRepository.findOne({
            where: { id },
        });

        if (!producto) {
        throw new NotFoundException({
            success: false,
            message: `No se encontró el producto con ID: ${id}`,
        });
        }

        await this.productoRepository.remove(producto);

        return {
            success: true,
            message: "Producto eliminado correctamente",
            data: {
                id: producto.id,
            },
        };
    }
}