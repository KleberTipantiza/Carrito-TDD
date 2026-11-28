export class Carrito {
  constructor() {
    this.items = [];
  }

  agregar(producto) {
    const existente = this.#encontrar(producto.id);
    if (existente) {
      existente.cantidad += producto.cantidad;
    } else {
      this.items.push({ ...producto });
    }
  }

  subtotal(id) {
    const item = this.#encontrar(id);
    return item.precio * item.cantidad;
  }

  total(descuento = 0) {
    const bruto = this.items.reduce((acc, i) => acc + i.precio * i.cantidad, 0);
    return bruto * (1 - descuento / 100);
  }

  #encontrar(id) {
    return this.items.find(i => i.id === id);
  }
}