export class Carrito {
  #productos = [];

  agregarProducto(producto) {
    this.#validarProducto(producto);
    this.#productos.push(producto);
  }

  calcularSubtotal() {
    const subtotal = this.#productos.reduce(
      (acumulado, producto) => acumulado + producto.precio * producto.cantidad,
      0,
    );

    return Math.round((subtotal + Number.EPSILON) * 100) / 100;
  }

  aplicarDescuento(porcentaje) {}

  calcularTotal() {}

  #validarProducto(producto) {
    if (producto.id === undefined || producto.id === '') {
      throw new Error('ID inválido');
    }

    if (producto.precio < 0) {
      throw new Error('Precio inválido');
    }

    if (producto.cantidad === 0) {
      throw new Error('Cantidad inválida');
    }
  }
}
