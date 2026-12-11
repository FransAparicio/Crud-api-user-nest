import { BadRequestException, NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { QueryFailedError } from 'typeorm';
import { Producto } from './entities/producto.entity.js';
import { ProductoService } from './producto.service.js';

describe('ProductoService', () => {
  let service: ProductoService;

  const repository = {
    create: vi.fn(),
    save: vi.fn(),
    find: vi.fn(),
    findOne: vi.fn(),
    remove: vi.fn(),
  };

  const datos = {
    sku: 'SKU-001',
    nombre: 'Teclado',
    descripcion: 'Teclado mecanico',
    imagen: 'https://ejemplo.com/teclado.png',
    precio: 49.99,
    stock: 10,
    status: true,
  };

  const producto = { id: 1, ...datos };

  // QueryFailedError es lo que lanza TypeORM cuando la base rechaza la query
  const errorDeBase = (mensaje: string) =>
    new QueryFailedError('INSERT INTO productos ...', [], new Error(mensaje));

  const capturar = (promesa: Promise<unknown>) => promesa.catch((e: unknown) => e);

  beforeEach(async () => {
    vi.resetAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProductoService,
        { provide: getRepositoryToken(Producto), useValue: repository },
      ],
    }).compile();

    service = module.get<ProductoService>(ProductoService);
  });

  describe('listar', () => {
    it('devuelve la lista de productos', async () => {
      repository.find.mockResolvedValue([producto]);

      await expect(service.listar()).resolves.toEqual({
        success: true,
        message: 'Productos obtenidos correctamente',
        data: [producto],
      });
    });

    it('incluye la categoría y la marca de cada producto', async () => {
      repository.find.mockResolvedValue([producto]);

      await service.listar();

      expect(repository.find).toHaveBeenCalledWith({
        relations: { categoria: true, marca: true },
      });
    });
  });

  describe('guardar', () => {
    it('devuelve el producto registrado', async () => {
      repository.create.mockReturnValue(datos);
      repository.save.mockResolvedValue(producto);

      await expect(service.guardar(datos)).resolves.toEqual({
        success: true,
        message: 'Producto registrado correctamente',
        data: producto,
      });
      expect(repository.create).toHaveBeenCalledWith(datos);
      expect(repository.save).toHaveBeenCalledWith(datos);
    });

    it('convierte el error de la base de datos en BadRequestException con el mensaje real', async () => {
      const mensaje = 'null value in column "sku" violates not-null constraint';
      repository.create.mockReturnValue(datos);
      repository.save.mockRejectedValue(errorDeBase(mensaje));

      const error = await capturar(service.guardar(datos));

      expect(error).toBeInstanceOf(BadRequestException);
      expect((error as BadRequestException).getResponse()).toEqual({
        success: false,
        message: 'No se pudo registrar el producto',
        error: mensaje,
      });
    });

    it('no rompe si el error lanzado no es una instancia de Error', async () => {
      repository.create.mockReturnValue(datos);
      repository.save.mockRejectedValue('fallo desconocido');

      const error = await capturar(service.guardar(datos));

      expect(error).toBeInstanceOf(BadRequestException);
      expect((error as BadRequestException).getResponse()).toMatchObject({
        error: 'fallo desconocido',
      });
    });
  });

  describe('mostrar', () => {
    it('devuelve el producto si existe', async () => {
      repository.findOne.mockResolvedValue(producto);

      await expect(service.mostrar(1)).resolves.toEqual({
        success: true,
        message: 'Producto obtenido correctamente',
        data: producto,
      });
      expect(repository.findOne).toHaveBeenCalledWith({
        where: { id: 1 },
        relations: { categoria: true, marca: true },
      });
    });

    it('lanza NotFoundException si no existe', async () => {
      repository.findOne.mockResolvedValue(null);

      const error = await capturar(service.mostrar(123));

      expect(error).toBeInstanceOf(NotFoundException);
      expect((error as NotFoundException).getResponse()).toEqual({
        success: false,
        message: 'No se encontró el producto con ID: 123',
      });
    });
  });

  describe('modificar', () => {
    it('actualiza solo los campos enviados', async () => {
      repository.findOne.mockResolvedValue({ ...producto });
      repository.save.mockImplementation((p: Producto) => Promise.resolve(p));

      await expect(service.modificar(1, { precio: 55 })).resolves.toEqual({
        success: true,
        message: 'Producto actualizado correctamente',
        data: { ...producto, precio: 55 },
      });
    });

    it('lanza NotFoundException si no existe', async () => {
      repository.findOne.mockResolvedValue(null);

      const error = await capturar(service.modificar(123, { precio: 55 }));

      expect(error).toBeInstanceOf(NotFoundException);
      expect(repository.save).not.toHaveBeenCalled();
    });

    it('convierte el error de la base en BadRequestException', async () => {
      const mensaje = 'invalid input syntax for type integer: "abc"';
      repository.findOne.mockResolvedValue({ ...producto });
      repository.save.mockRejectedValue(errorDeBase(mensaje));

      const error = await capturar(service.modificar(1, { stock: 'abc' }));

      expect(error).toBeInstanceOf(BadRequestException);
      expect((error as BadRequestException).getResponse()).toEqual({
        success: false,
        message: 'No se pudo actualizar el producto',
        error: mensaje,
      });
    });
  });

  describe('eliminar', () => {
    it('elimina el producto existente', async () => {
      repository.findOne.mockResolvedValue(producto);
      repository.remove.mockResolvedValue(producto);

      await expect(service.eliminar(1)).resolves.toEqual({
        success: true,
        message: 'Producto eliminado correctamente',
        data: { id: 1 },
      });
      expect(repository.remove).toHaveBeenCalledWith(producto);
    });

    it('lanza NotFoundException si no existe', async () => {
      repository.findOne.mockResolvedValue(null);

      const error = await capturar(service.eliminar(123));

      expect(error).toBeInstanceOf(NotFoundException);
      expect((error as NotFoundException).getResponse()).toEqual({
        success: false,
        message: 'No se encontró el producto con ID: 123',
      });
      expect(repository.remove).not.toHaveBeenCalled();
    });
  });
});
