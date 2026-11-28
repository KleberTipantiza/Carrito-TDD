const calcularSubtotal = (item) => item.precio * item.cantidad;

export class Carrito {
  constructor() {
    this.items = [];
  }

  agregar(producto) {
    if (typeof producto.precio !== 'number' || Number.isNaN(producto.precio) || producto.precio < 0) {
      throw new Error('Precio inválido');
    }
    if (!Number.isInteger(producto.cantidad) || producto.cantidad <= 0) {
      throw new Error('Cantidad inválida');
    }
    const existente = this.#encontrar(producto.id);
    if (existente) {
      existente.cantidad += producto.cantidad;
    } else {
      this.items.push({ ...producto });
    }
  }

  actualizarCantidad(id, cantidad) {
    if (!Number.isInteger(cantidad) || cantidad <= 0) {
      throw new Error('Cantidad inválida');
    }
    const item = this.#encontrar(id);
    if (!item) {
      throw new Error('Producto no encontrado');
    }
    item.cantidad = cantidad;
  }

  eliminar(id) {
    if (!this.#encontrar(id)) {
      throw new Error('Producto no encontrado');
    }
    this.items = this.items.filter(i => i.id !== id);
  }

  subtotal(id) {
    const item = this.#encontrar(id);
    if (!item) {
      throw new Error('Producto no encontrado');
    }
    return calcularSubtotal(item);
  }

  total(descuento = 0) {
    if (typeof descuento !== 'number' || Number.isNaN(descuento) || descuento < 0 || descuento > 100) {
      throw new Error('Descuento fuera de rango');
    }
    const bruto = this.items.reduce((acc, i) => acc + calcularSubtotal(i), 0);
    return bruto * (1 - descuento / 100);
  }

  #encontrar(id) {
    return this.items.find(i => i.id === id);
  }
}