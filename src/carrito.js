const validarPrecio = (precio) => {
  if (!Number.isFinite(precio) || precio < 0) {
    throw new Error('Precio inválido');
  }
};

const validarCantidad = (cantidad) => {
  if (!Number.isInteger(cantidad) || cantidad <= 0) {
    throw new Error('Cantidad inválida');
  }
};

const validarDescuento = (descuento) => {
  if (!Number.isFinite(descuento) || descuento < 0 || descuento > 100) {
    throw new Error('Descuento fuera de rango');
  }
};

const redondear = (valor) => Math.round(valor * 100) / 100;
const aplicarDescuento = (monto, descuento) => redondear(monto * (1 - descuento / 100));

const calcularSubtotal = (item) => item.precio * item.cantidad;

export class Carrito {
  constructor() {
    this.items = [];
  }

  agregar(producto) {
    validarPrecio(producto.precio);
    validarCantidad(producto.cantidad);
    const existente = this.#encontrar(producto.id);
    if (existente) {
      existente.cantidad += producto.cantidad;
    } else {
      this.items.push({ ...producto });
    }
  }

  actualizarCantidad(id, cantidad) {
    validarCantidad(cantidad);
    this.#obtener(id).cantidad = cantidad;
  }

  eliminar(id) {
    this.#obtener(id);
    this.items = this.items.filter(i => i.id !== id);
  }

  subtotal(id) {
    return calcularSubtotal(this.#obtener(id));
  }

  total(descuento = 0) {
    validarDescuento(descuento);
    const bruto = this.items.reduce((acc, i) => acc + calcularSubtotal(i), 0);
        return aplicarDescuento(bruto, descuento);
  }

  #encontrar(id) {
    return this.items.find(i => i.id === id);
  }

  #obtener(id) {
    const item = this.#encontrar(id);
    if (!item) {
      throw new Error('Producto no encontrado');
    }
    return item;
  }
}