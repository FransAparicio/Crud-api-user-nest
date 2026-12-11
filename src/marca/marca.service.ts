import { Injectable } from '@nestjs/common';
import { CreateMarcaDto } from './dto/create-marca.dto.js';
import { UpdateMarcaDto } from './dto/update-marca.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Marca } from './entities/marca.entity.js';

@Injectable()
export class MarcaService {

  constructor(
    @InjectRepository(Marca)
    private marcaRepository:Repository<Marca>
  ){}

  async create(datos: CreateMarcaDto) {
    const marca = this.marcaRepository.create(datos);
    const nuevaMarca = await this.marcaRepository.save(marca);
    return {
              success: true,
              message: "Marca registrada correctamente",
              data: nuevaMarca,
            };
  }

  async findAll() {
    const marcas = await this.marcaRepository.find({
            order: { nombre: "ASC" },
        });

        return {
            success: true,
            message: "Marcas obtenidas correctamente",
            data: marcas,
        };
  }

  findOne(id: number) {
    return `This action returns a #${id} marca`;
  }

  update(id: number, updateMarcaDto: UpdateMarcaDto) {
    return `This action updates a #${id} marca`;
  }

  remove(id: number) {
    return `This action removes a #${id} marca`;
  }
}
