import { BadRequestException, NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { QueryFailedError } from 'typeorm';
import { CategoriaService } from './categoria.service.js';
import { Categoria } from './entities/categoria.entity.js';

describe('CategoriaService', () => {
  let service: CategoriaService;

  const repository = {
    create: vi.fn(),
    save: vi.fn(),
    find: vi.fn(),
    findOne: vi.fn(),
    remove: vi.fn(),
  };

  const datos = {
    nombre: 'Periféricos',
    descripcion: 'Teclados, mouse y monitores',
    status: true,
  };

  const categoria = { id: 1, ...datos };

  // QueryFailedError es lo que lanza TypeORM cuando la base rechaza la query
  const errorDeBase = (mensaje: string, codigo?: string) => {
    const driverError = Object.assign(new Error(mensaje), codigo ? { code: codigo } : {});
    return new QueryFailedError('INSERT INTO categorias ...', [], driverError);
  };

  const capturar = (promesa: Promise<unknown>) => promesa.catch((e: unknown) => e);

  beforeEach(async () => {
    vi.resetAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CategoriaService,
        { provide: getRepositoryToken(Categoria), useValue: repository },
      ],
    }).compile();

    service = module.get<CategoriaService>(CategoriaService);
  });

  describe('listar', () => {
    it('devuelve la lista ordenada por nombre', async () => {
      repository.find.mockResolvedValue([categoria]);

      await expect(service.listar()).resolves.toEqual({
        success: true,
        message: 'Categorías obtenidas correctamente',
        data: [categoria],
      });
      expect(repository.find).toHaveBeenCalledWith({ order: { nombre: 'ASC' } });
    });
  });

  describe('guardar', () => {
    it('devuelve la categoría registrada', async () => {
      repository.create.mockReturnValue(datos);
      repository.save.mockResolvedValue(categoria);

      await expect(service.guardar(datos)).resolves.toEqual({
        success: true,
        message: 'Categoría registrada correctamente',
        data: categoria,
      });
      expect(repository.create).toHaveBeenCalledWith(datos);
      expect(repository.save).toHaveBeenCalledWith(datos);
    });

    it('traduce el nombre duplicado (23505) a un mensaje claro', async () => {
      repository.create.mockReturnValue(datos);
      repository.save.mockRejectedValue(
        errorDeBase('duplicate key value violates unique constraint', '23505'),
      );

      const error = await capturar(service.guardar(datos));

      expect(error).toBeInstanceOf(BadRequestException);
      expect((error as BadRequestException).getResponse()).toEqual({
        success: false,
        message: 'No se pudo registrar la categoría',
        error: 'Ya existe una categoría con ese nombre',
      });
    });

    it('muestra el mensaje real ante otros errores de la base', async () => {
      const mensaje = 'null value in column "nombre" violates not-null constraint';
      repository.create.mockReturnValue(datos);
      repository.save.mockRejectedValue(errorDeBase(mensaje));

      const error = await capturar(service.guardar(datos));

      expect(error).toBeInstanceOf(BadRequestException);
      expect((error as BadRequestException).getResponse()).toMatchObject({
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
    it('devuelve la categoría si existe', async () => {
      repository.findOne.mockResolvedValue(categoria);

      await expect(service.mostrar(1)).resolves.toEqual({
        success: true,
        message: 'Categoría obtenida correctamente',
        data: categoria,
      });
      expect(repository.findOne).toHaveBeenCalledWith({ where: { id: 1 } });
    });

    it('lanza NotFoundException si no existe', async () => {
      repository.findOne.mockResolvedValue(null);

      const error = await capturar(service.mostrar(123));

      expect(error).toBeInstanceOf(NotFoundException);
      expect((error as NotFoundException).getResponse()).toEqual({
        success: false,
        message: 'No se encontró la categoría con ID: 123',
      });
    });
  });

  describe('modificar', () => {
    it('actualiza solo los campos enviados', async () => {
      repository.findOne.mockResolvedValue({ ...categoria });
      repository.save.mockImplementation((c: Categoria) => Promise.resolve(c));

      await expect(service.modificar(1, { descripcion: 'Nueva' })).resolves.toEqual({
        success: true,
        message: 'Categoría actualizada correctamente',
        data: { ...categoria, descripcion: 'Nueva' },
      });
    });

    it('lanza NotFoundException si no existe', async () => {
      repository.findOne.mockResolvedValue(null);

      const error = await capturar(service.modificar(123, { status: false }));

      expect(error).toBeInstanceOf(NotFoundException);
      expect(repository.save).not.toHaveBeenCalled();
    });

    it('convierte el error de la base en BadRequestException', async () => {
      const mensaje = 'invalid input syntax for type boolean: "quizas"';
      repository.findOne.mockResolvedValue({ ...categoria });
      repository.save.mockRejectedValue(errorDeBase(mensaje));

      const error = await capturar(service.modificar(1, { status: 'quizas' } as never));

      expect(error).toBeInstanceOf(BadRequestException);
      expect((error as BadRequestException).getResponse()).toEqual({
        success: false,
        message: 'No se pudo actualizar la categoría',
        error: mensaje,
      });
    });
  });

  describe('eliminar', () => {
    it('elimina la categoría existente', async () => {
      repository.findOne.mockResolvedValue(categoria);
      repository.remove.mockResolvedValue(categoria);

      await expect(service.eliminar(1)).resolves.toEqual({
        success: true,
        message: 'Categoría eliminada correctamente',
        data: { id: 1 },
      });
      expect(repository.remove).toHaveBeenCalledWith(categoria);
    });

    it('lanza NotFoundException si no existe', async () => {
      repository.findOne.mockResolvedValue(null);

      const error = await capturar(service.eliminar(123));

      expect(error).toBeInstanceOf(NotFoundException);
      expect((error as NotFoundException).getResponse()).toEqual({
        success: false,
        message: 'No se encontró la categoría con ID: 123',
      });
      expect(repository.remove).not.toHaveBeenCalled();
    });
  });
});
