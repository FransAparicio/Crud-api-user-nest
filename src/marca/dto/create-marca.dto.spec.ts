import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { CreateMarcaDto } from './create-marca.dto.js';
import { UpdateMarcaDto } from './update-marca.dto.js';

const propiedadesInvalidas = async (
  clase: typeof CreateMarcaDto | typeof UpdateMarcaDto,
  datos: object,
) => {
  const dto = plainToInstance(clase, datos);
  const errores = await validate(dto);
  return errores.map((error) => error.property);
};

describe('DTOs de marca', () => {
  it('acepta una marca válida', async () => {
    await expect(
      propiedadesInvalidas(CreateMarcaDto, {
        nombre: 'Logitech',
        descripcion: 'Periféricos y accesorios',
        status: true,
      }),
    ).resolves.toEqual([]);
  });

  it('acepta el alta solo con el nombre', async () => {
    await expect(propiedadesInvalidas(CreateMarcaDto, { nombre: 'Logitech' })).resolves.toEqual(
      [],
    );
  });

  it('rechaza el nombre vacío', async () => {
    await expect(propiedadesInvalidas(CreateMarcaDto, { nombre: '' })).resolves.toEqual([
      'nombre',
    ]);
  });

  it('rechaza un nombre de más de 80 caracteres', async () => {
    await expect(
      propiedadesInvalidas(CreateMarcaDto, { nombre: 'a'.repeat(81) }),
    ).resolves.toEqual(['nombre']);
  });

  it('rechaza un estado que no es booleano', async () => {
    await expect(
      propiedadesInvalidas(CreateMarcaDto, { nombre: 'Logitech', status: 'true' }),
    ).resolves.toEqual(['status']);
  });

  it('rechaza una descripción que no es texto', async () => {
    await expect(
      propiedadesInvalidas(CreateMarcaDto, { nombre: 'Logitech', descripcion: 123 }),
    ).resolves.toEqual(['descripcion']);
  });

  it('rechaza una descripción de más de 255 caracteres', async () => {
    await expect(
      propiedadesInvalidas(CreateMarcaDto, { nombre: 'Logitech', descripcion: 'a'.repeat(256) }),
    ).resolves.toEqual(['descripcion']);
  });

  it('permite modificar sin enviar ningún campo', async () => {
    await expect(propiedadesInvalidas(UpdateMarcaDto, {})).resolves.toEqual([]);
  });

  it('mantiene las reglas de validación al modificar', async () => {
    await expect(propiedadesInvalidas(UpdateMarcaDto, { nombre: '' })).resolves.toEqual([
      'nombre',
    ]);
  });
});
