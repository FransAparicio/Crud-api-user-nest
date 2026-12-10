import { Test, TestingModule } from '@nestjs/testing';
import { CategoriaController } from './categoria.controller.js';
import { CategoriaService } from './categoria.service.js';

describe('CategoriaController', () => {
  let controller: CategoriaController;

  const service = {
    listar: vi.fn(),
    guardar: vi.fn(),
    mostrar: vi.fn(),
    modificar: vi.fn(),
    eliminar: vi.fn(),
  };

  beforeEach(async () => {
    vi.resetAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      controllers: [CategoriaController],
      providers: [{ provide: CategoriaService, useValue: service }],
    }).compile();

    controller = module.get<CategoriaController>(CategoriaController);
  });

  it('delega el alta en el servicio con el DTO validado', async () => {
    const datos = { nombre: 'Periféricos', status: true };
    service.guardar.mockResolvedValue({ success: true, data: { id: 1 } });

    await controller.fnGuardar(datos);

    expect(service.guardar).toHaveBeenCalledWith(datos);
  });

  it('delega el listado en el servicio', async () => {
    service.listar.mockResolvedValue({ success: true, data: [] });

    await expect(controller.fnListar()).resolves.toEqual({ success: true, data: [] });
  });

  it('delega el borrado usando el id numérico', async () => {
    service.eliminar.mockResolvedValue({ success: true, data: { id: 7 } });

    await controller.fnEliminar(7);

    expect(service.eliminar).toHaveBeenCalledWith(7);
  });
});
