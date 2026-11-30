export class Carrito {
  #productos = [];
  #descuento = 0;

  agregarProducto(producto) {
    this.#validarProducto(producto);
    this.#productos.push(producto);
  }

  calcularSubtotal() {
    const subtotal = this.#productos.reduce(
      (acumulado, producto) => acumulado + producto.precio * producto.cantidad,
      0,
    );

    return this.#redondearImporte(subtotal);
  }

  aplicarDescuento(porcentaje) {
    if (porcentaje < 0 || porcentaje > 100) {
      throw new Error('Descuento inválido');
    }

    this.#descuento = porcentaje;
  }

  calcularTotal() {
    const total = this.calcularSubtotal() * (1 - this.#descuento / 100);

    return this.#redondearImporte(total);
  }

  actualizarCantidad(id, cantidad) {
    const indice = this.#buscarIndiceProducto(id);

    if (!Number.isInteger(cantidad) || cantidad <= 0) {
      throw new Error('Cantidad inválida');
    }

    this.#productos[indice].cantidad = cantidad;
  }

  eliminarProducto(id) {
    const indice = this.#buscarIndiceProducto(id);

    this.#productos.splice(indice, 1);
  }

  #buscarIndiceProducto(id) {
    const indice = this.#productos.findIndex(
      (producto) => producto.id === id,
    );

    if (indice === -1) {
      throw new Error('Producto inexistente');
    }

    return indice;
  }

  #redondearImporte(valor) {
    return Math.round((valor + Number.EPSILON) * 100) / 100;
  }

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
