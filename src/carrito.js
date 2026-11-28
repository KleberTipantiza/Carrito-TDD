const calcularSubtotal = (item) => item.precio * item.cantidad;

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
    return calcularSubtotal(this.#encontrar(id));
  }

  total(descuento = 0) {
    const bruto = this.items.reduce((acc, i) => acc + calcularSubtotal(i), 0);
    return bruto * (1 - descuento / 100);
  }

  #encontrar(id) {
    return this.items.find(i => i.id === id);
  }
}