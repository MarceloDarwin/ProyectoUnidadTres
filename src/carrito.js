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
    if (
      typeof porcentaje !== 'number' ||
      !Number.isFinite(porcentaje) ||
      porcentaje < 0 ||
      porcentaje > 100
    ) {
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

    this.#validarCantidad(cantidad);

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

  #validarCantidad(cantidad) {
    if (!Number.isInteger(cantidad) || cantidad <= 0) {
      throw new Error('Cantidad inválida');
    }
  }

  #validarProducto(producto) {
    if (
      producto.id === undefined ||
      producto.id === null ||
      (typeof producto.id === 'string' && producto.id.trim() === '')
    ) {
      throw new Error('ID inválido');
    }

    const idDuplicado = this.#productos.some(
      (productoAlmacenado) => productoAlmacenado.id === producto.id,
    );

    if (idDuplicado) {
      throw new Error('ID duplicado');
    }

    if (typeof producto.nombre !== 'string' || producto.nombre.trim() === '') {
      throw new Error('Nombre inválido');
    }

    if (
      typeof producto.precio !== 'number' ||
      !Number.isFinite(producto.precio) ||
      producto.precio < 0
    ) {
      throw new Error('Precio inválido');
    }

    this.#validarCantidad(producto.cantidad);
  }
}
