export class Carrito {
  constructor() {
    this.items = [];
  }

  agregar(producto) {
    const existente = this.items.find(i => i.id === producto.id);
    if (existente) {
      existente.cantidad += producto.cantidad;
    } else {
      this.items.push({ ...producto });
    }
  }
}