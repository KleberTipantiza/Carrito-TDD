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

  #encontrar(id) {
    return this.items.find(i => i.id === id);
  }
}