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