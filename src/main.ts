import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Valida los DTO con class-validator y descarta los campos no declarados
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // habilitando los cors para poder conectarce desde el frontend en Desarrollo
  app.enableCors({
    origin: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'Accept'],
  });

  // Lineas de codigo para documentar con Swagger
  const config = new DocumentBuilder()
    .setTitle('BackEnd NODE/NestJS')
    .setDescription('CRUD')
    .setVersion('1.0.1')
    .addTag('usuarios, productos, categorias, marcas')
    .build();
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, documentFactory); // http://localhost:3000/docs, donde docs se púede cambiar por cualquier nombre que se desee

  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
