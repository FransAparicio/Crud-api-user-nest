import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { QueryFailedError, Repository } from "typeorm";
import { CreateCategoriaDto } from "./dto/create-categoria.dto.js";
import { UpdateCategoriaDto } from "./dto/update-categoria.dto.js";
import { Categoria } from "./entities/categoria.entity.js";

@Injectable()
export class CategoriaService{

    constructor(
        @InjectRepository(Categoria)
        private categoriaRepository: Repository<Categoria>
    ){}

    // Traduce el error de Postgres a un mensaje entendible
    private detalleError(error: unknown): string {
        if (error instanceof QueryFailedError) {
            const codigo = (error.driverError as { code?: string } | undefined)?.code;
            if (codigo === "23505") {
                return "Ya existe una categoría con ese nombre";
            }
        }

        return error instanceof Error ? error.message : String(error);
    }

    // LISTAR CATEGORIAS
    async listar() {
        const categorias = await this.categoriaRepository.find({
            order: { nombre: "ASC" },
        });

        return {
            success: true,
            message: "Categorías obtenidas correctamente",
            data: categorias,
        };
    }

    // REGISTRAR CATEGORIA
    async guardar(datos: CreateCategoriaDto) {
        try {
            const categoria = this.categoriaRepository.create(datos);
            const nuevaCategoria = await this.categoriaRepository.save(categoria);

            return {
                success: true,
                message: "Categoría registrada correctamente",
                data: nuevaCategoria,
            };
        } catch (error) {
            throw new BadRequestException({
                success: false,
                message: "No se pudo registrar la categoría",
                error: this.detalleError(error),
            });
        }
    }

    // MOSTRAR CATEGORIA
    async mostrar(id: number) {
        const categoria = await this.categoriaRepository.findOne({
            where: { id },
        });

        if (!categoria) {
            throw new NotFoundException({
                success: false,
                message: `No se encontró la categoría con ID: ${id}`,
            });
        }

        return {
            success: true,
            message: "Categoría obtenida correctamente",
            data: categoria,
        };
    }

    // MODIFICAR CATEGORIA
    async modificar(id: number, datos: UpdateCategoriaDto) {
        const categoria = await this.categoriaRepository.findOne({
            where: { id },
        });

        if (!categoria) {
            throw new NotFoundException({
                success: false,
                message: `No se encontró la categoría con ID: ${id}`,
            });
        }

        try {
            Object.assign(categoria, datos);
            const categoriaActualizada = await this.categoriaRepository.save(categoria);

            return {
                success: true,
                message: "Categoría actualizada correctamente",
                data: categoriaActualizada,
            };
        } catch (error) {
            throw new BadRequestException({
                success: false,
                message: "No se pudo actualizar la categoría",
                error: this.detalleError(error),
            });
        }
    }

    // ELIMINAR CATEGORIA
    async eliminar(id: number) {
        const categoria = await this.categoriaRepository.findOne({
            where: { id },
        });

        if (!categoria) {
            throw new NotFoundException({
                success: false,
                message: `No se encontró la categoría con ID: ${id}`,
            });
        }

        await this.categoriaRepository.remove(categoria);

        return {
            success: true,
            message: "Categoría eliminada correctamente",
            data: { id: categoria.id },
        };
    }
}
