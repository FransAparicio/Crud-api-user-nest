import { Test, TestingModule } from '@nestjs/testing';
import { MarcaController } from './marca.controller.js';
import { MarcaService } from './marca.service.js';

describe('MarcaController', () => {
  let controller: MarcaController;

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
      controllers: [MarcaController],
      providers: [{ provide: MarcaService, useValue: service }],
    }).compile();

    controller = module.get<MarcaController>(MarcaController);
  });

  it('delega el alta en el servicio con el DTO validado', async () => {
    const datos = { nombre: 'Logitech', status: true };
    service.guardar.mockResolvedValue({ success: true, data: { id: 1 } });

    await controller.fnGuardar(datos);

    expect(service.guardar).toHaveBeenCalledWith(datos);
  });

  it('delega el listado en el servicio', async () => {
    service.listar.mockResolvedValue({ success: true, data: [] });

    await expect(controller.fnListar()).resolves.toEqual({ success: true, data: [] });
  });

  it('delega la consulta usando el id numérico', async () => {
    service.mostrar.mockResolvedValue({ success: true, data: { id: 3 } });

    await controller.fnMostrar(3);

    expect(service.mostrar).toHaveBeenCalledWith(3);
  });

  it('delega la modificación usando el id numérico', async () => {
    const datos = { descripcion: 'Nueva' };
    service.modificar.mockResolvedValue({ success: true, data: { id: 5 } });

    await controller.fnModificar(5, datos);

    expect(service.modificar).toHaveBeenCalledWith(5, datos);
  });

  it('delega el borrado usando el id numérico', async () => {
    service.eliminar.mockResolvedValue({ success: true, data: { id: 7 } });

    await controller.fnEliminar(7);

    expect(service.eliminar).toHaveBeenCalledWith(7);
  });
});
