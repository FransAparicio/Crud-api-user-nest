import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { QueryFailedError, Repository } from "typeorm";
import { CreateMarcaDto } from "./dto/create-marca.dto.js";
import { UpdateMarcaDto } from "./dto/update-marca.dto.js";
import { Marca } from "./entities/marca.entity.js";

@Injectable()
export class MarcaService{

    constructor(
        @InjectRepository(Marca)
        private marcaRepository: Repository<Marca>
    ){}

    // Traduce el error de Postgres a un mensaje entendible
    private detalleError(error: unknown): string {
        if (error instanceof QueryFailedError) {
            const codigo = (error.driverError as { code?: string } | undefined)?.code;
            if (codigo === "23505") {
                return "Ya existe una marca con ese nombre";
            }
        }

        return error instanceof Error ? error.message : String(error);
    }

    // LISTAR MARCAS
    async listar() {
        const marcas = await this.marcaRepository.find({
            order: { nombre: "ASC" },
        });

        return {
            success: true,
            message: "Marcas obtenidas correctamente",
            data: marcas,
        };
    }

    // REGISTRAR MARCA
    async guardar(datos: CreateMarcaDto) {
        try {
            const marca = this.marcaRepository.create(datos);
            const nuevaMarca = await this.marcaRepository.save(marca);

            return {
                success: true,
                message: "Marca registrada correctamente",
                data: nuevaMarca,
            };
        } catch (error) {
            throw new BadRequestException({
                success: false,
                message: "No se pudo registrar la marca",
                error: this.detalleError(error),
            });
        }
    }

    // MOSTRAR MARCA
    async mostrar(id: number) {
        const marca = await this.marcaRepository.findOne({
            where: { id },
        });

        if (!marca) {
            throw new NotFoundException({
                success: false,
                message: `No se encontró la marca con ID: ${id}`,
            });
        }

        return {
            success: true,
            message: "Marca obtenida correctamente",
            data: marca,
        };
    }

    // MODIFICAR MARCA
    async modificar(id: number, datos: UpdateMarcaDto) {
        const marca = await this.marcaRepository.findOne({
            where: { id },
        });

        if (!marca) {
            throw new NotFoundException({
                success: false,
                message: `No se encontró la marca con ID: ${id}`,
            });
        }

        try {
            Object.assign(marca, datos);
            const marcaActualizada = await this.marcaRepository.save(marca);

            return {
                success: true,
                message: "Marca actualizada correctamente",
                data: marcaActualizada,
            };
        } catch (error) {
            throw new BadRequestException({
                success: false,
                message: "No se pudo actualizar la marca",
                error: this.detalleError(error),
            });
        }
    }

    // ELIMINAR MARCA
    async eliminar(id: number) {
        const marca = await this.marcaRepository.findOne({
            where: { id },
        });

        if (!marca) {
            throw new NotFoundException({
                success: false,
                message: `No se encontró la marca con ID: ${id}`,
            });
        }

        await this.marcaRepository.remove(marca);

        return {
            success: true,
            message: "Marca eliminada correctamente",
            data: { id: marca.id },
        };
    }
}
