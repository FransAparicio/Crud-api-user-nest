import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { UsuarioModule } from './usuario/usuario.module.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Usuario } from './usuario/entities/usuario.entity.js';
import { ProductoModule } from './producto/producto.module.js';
import { Producto } from './producto/entities/producto.entity.js';
import { CategoriaModule } from './categoria/categoria.module.js';
import { Categoria } from './categoria/entities/categoria.entity.js';
import { MarcaModule } from './marca/marca.module.js';
import { Marca } from './marca/entities/marca.entity.js';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'postgres',
      database: 'bd_crud_usuarios_nest',
      entities: [Usuario, Producto, Categoria, Marca],
      synchronize: true,
    }),
    UsuarioModule,
    ProductoModule,
    CategoriaModule,
    MarcaModule],
  controllers: [AppController],
  providers: [AppService],
})

export class AppModule {}
