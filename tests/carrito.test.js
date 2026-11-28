import { describe, it, expect, beforeEach } from 'vitest';
import { Carrito } from '../src/carrito.js';

describe('RF-01 agregar productos', () => {
  let carrito;

  beforeEach(() => {
    carrito = new Carrito();
  });

  it('CP-01: agrega un producto válido', () => {
    carrito.agregar({ id: 1, nombre: 'Pan', precio: 2.5, cantidad: 2 });

    expect(carrito.items).toHaveLength(1);
    expect(carrito.items[0]).toEqual({ id: 1, nombre: 'Pan', precio: 2.5, cantidad: 2 });
  });

  it('CP-02: suma la cantidad si el ID ya existe', () => {
    carrito.agregar({ id: 1, nombre: 'Pan', precio: 2.5, cantidad: 1 });
    carrito.agregar({ id: 1, nombre: 'Pan', precio: 2.5, cantidad: 2 });

    expect(carrito.items).toHaveLength(1);
    expect(carrito.items[0].cantidad).toBe(3);
  });
});

describe('RF-02 y RF-03 subtotal, total y descuento', () => {
  let carrito;

  beforeEach(() => {
    carrito = new Carrito();
    carrito.agregar({ id: 1, nombre: 'Pan', precio: 2.5, cantidad: 2 });
    carrito.agregar({ id: 2, nombre: 'Leche', precio: 1, cantidad: 3 });
  });

  it('CP-05: calcula el subtotal de un ítem', () => {
    expect(carrito.subtotal(1)).toBe(5);
  });

  it('CP-06: calcula el total de varios productos', () => {
    expect(carrito.total()).toBe(8);
  });

  it('CP-07: el total de un carrito vacío es 0', () => {
    expect(new Carrito().total()).toBe(0);
  });

  it('CP-08: aplica un descuento del 10 %', () => {
    expect(carrito.total(10)).toBeCloseTo(7.2);
  });

  it('CP-09: un descuento de 0 % no cambia el total', () => {
    expect(carrito.total(0)).toBe(8);
  });

  it('CP-10: un descuento de 100 % deja el total en 0', () => {
    expect(carrito.total(100)).toBe(0);
  });
});

describe('RF-04 actualizar y eliminar', () => {
  let carrito;

  beforeEach(() => {
    carrito = new Carrito();
    carrito.agregar({ id: 1, nombre: 'Pan', precio: 2.5, cantidad: 2 });
  });

  it('CP-13: actualiza la cantidad de un producto existente', () => {
    carrito.actualizarCantidad(1, 5);
    expect(carrito.items[0].cantidad).toBe(5);
  });

  it('CP-14: elimina un producto existente', () => {
    carrito.eliminar(1);
    expect(carrito.items).toHaveLength(0);
  });

  it('CP-15: rechaza eliminar un ID inexistente', () => {
    expect(() => carrito.eliminar(99)).toThrow('Producto no encontrado');
  });

  it('rechaza actualizar la cantidad de un ID inexistente', () => {
    expect(() => carrito.actualizarCantidad(99, 3)).toThrow('Producto no encontrado');
  });

  it('CP-16: rechaza actualizar a una cantidad negativa', () => {
    expect(() => carrito.actualizarCantidad(1, -2)).toThrow('Cantidad inválida');
  });

  it('rechaza calcular el subtotal de un ID inexistente', () => {
    expect(() => carrito.subtotal(99)).toThrow('Producto no encontrado');
  });
});

describe('RF-05 validaciones', () => {
  const base = { id: 1, nombre: 'Pan', precio: 2.5, cantidad: 1 };
  let carrito;

  beforeEach(() => {
    carrito = new Carrito();
  });

  it('CP-17: rechaza un precio negativo', () => {
    expect(() => carrito.agregar({ ...base, precio: -1 })).toThrow('Precio inválido');
  });

  it('CP-03: acepta un precio 0', () => {
    carrito.agregar({ ...base, precio: 0 });
    expect(carrito.items).toHaveLength(1);
  });

  it('rechaza un precio que no es número', () => {
    expect(() => carrito.agregar({ ...base, precio: 'abc' })).toThrow('Precio inválido');
  });

  it.each([0, -2, 1.5, NaN])('CP-04/18/19: rechaza la cantidad inválida %s', (cantidad) => {
    expect(() => carrito.agregar({ ...base, cantidad })).toThrow('Cantidad inválida');
  });

  it.each([-1, 101, NaN, '10'])('CP-11/12/20: rechaza el descuento fuera de rango %s', (descuento) => {
    expect(() => carrito.total(descuento)).toThrow('Descuento fuera de rango');
  });
});

describe('Ampliación de casos negativos y precisión', () => {
  const base = { id: 1, nombre: 'Pan', precio: 2.5, cantidad: 1 };

  it('rechaza un precio infinito', () => {
    expect(() => new Carrito().agregar({ ...base, precio: Infinity })).toThrow('Precio inválido');
  });

  it('rechaza un precio NaN', () => {
    expect(() => new Carrito().agregar({ ...base, precio: NaN })).toThrow('Precio inválido');
  });

  it('rechaza una cantidad en texto', () => {
    expect(() => new Carrito().agregar({ ...base, cantidad: '2' })).toThrow('Cantidad inválida');
  });

  it('el total no arrastra errores de punto flotante', () => {
    const carrito = new Carrito();
    carrito.agregar({ id: 1, nombre: 'Chicle', precio: 0.1, cantidad: 3 });
    expect(carrito.total()).toBe(0.3);
  });
});