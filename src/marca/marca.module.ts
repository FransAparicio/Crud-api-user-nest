import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MarcaService } from './marca.service.js';
import { MarcaController } from './marca.controller.js';
import { Marca } from './entities/marca.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Marca])], // Aqui se Registra la Entidad/entities
  controllers: [MarcaController],
  providers: [MarcaService],
})

export class MarcaModule {}
