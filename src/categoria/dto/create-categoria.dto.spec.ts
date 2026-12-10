import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { CreateCategoriaDto } from './create-categoria.dto.js';
import { UpdateCategoriaDto } from './update-categoria.dto.js';

const propiedadesInvalidas = async (
  clase: typeof CreateCategoriaDto | typeof UpdateCategoriaDto,
  datos: object,
) => {
  const dto = plainToInstance(clase, datos);
  const errores = await validate(dto);
  return errores.map((error) => error.property);
};

describe('DTOs de categoría', () => {
  it('acepta una categoría válida', async () => {
    await expect(
      propiedadesInvalidas(CreateCategoriaDto, {
        nombre: 'Periféricos',
        descripcion: 'Teclados y mouse',
        status: true,
      }),
    ).resolves.toEqual([]);
  });

  it('acepta el alta solo con el nombre', async () => {
    await expect(
      propiedadesInvalidas(CreateCategoriaDto, { nombre: 'Periféricos' }),
    ).resolves.toEqual([]);
  });

  it('rechaza el nombre vacío', async () => {
    await expect(propiedadesInvalidas(CreateCategoriaDto, { nombre: '' })).resolves.toEqual([
      'nombre',
    ]);
  });

  it('rechaza un nombre de más de 80 caracteres', async () => {
    await expect(
      propiedadesInvalidas(CreateCategoriaDto, { nombre: 'a'.repeat(81) }),
    ).resolves.toEqual(['nombre']);
  });

  it('rechaza un estado que no es booleano', async () => {
    await expect(
      propiedadesInvalidas(CreateCategoriaDto, { nombre: 'Periféricos', status: 'true' }),
    ).resolves.toEqual(['status']);
  });

  it('rechaza una descripción que no es texto', async () => {
    await expect(
      propiedadesInvalidas(CreateCategoriaDto, { nombre: 'Periféricos', descripcion: 123 }),
    ).resolves.toEqual(['descripcion']);
  });

  it('permite modificar sin enviar ningún campo', async () => {
    await expect(propiedadesInvalidas(UpdateCategoriaDto, {})).resolves.toEqual([]);
  });

  it('mantiene las reglas de validación al modificar', async () => {
    await expect(
      propiedadesInvalidas(UpdateCategoriaDto, { nombre: '' }),
    ).resolves.toEqual(['nombre']);
  });
});
