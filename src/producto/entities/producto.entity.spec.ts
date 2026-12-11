import { getMetadataArgsStorage } from 'typeorm';
import { Producto } from './producto.entity.js';

const columna = (nombre: string) =>
  getMetadataArgsStorage().columns.find(
    (columna) => columna.target === Producto && columna.propertyName === nombre,
  );

describe('Entidad Producto', () => {
  it('permite guardar productos sin descripción', () => {
    expect(columna('descripcion')?.options.nullable).toBe(true);
  });

  it('permite guardar productos sin imagen', () => {
    expect(columna('imagen')?.options.nullable).toBe(true);
  });

  it('sigue exigiendo sku, nombre, precio, stock y estado', () => {
    for (const nombre of ['sku', 'nombre', 'precio', 'stock', 'status']) {
      expect(columna(nombre)?.options.nullable).toBeFalsy();
    }
  });
});
