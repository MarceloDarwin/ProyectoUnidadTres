import { describe, expect, it } from 'vitest';
import { Carrito } from '../src/carrito.js';

describe('Ciclo 1: agregar productos y calcular el subtotal', () => {
  it('CP-01: calcula 5.00 al agregar un producto de 2.50 con cantidad 2', () => {
    // Arrange
    const carrito = new Carrito();
    const producto = { id: 'P1', nombre: 'Pan', precio: 2.5, cantidad: 2 };

    // Act
    carrito.agregarProducto(producto);
    const subtotal = carrito.calcularSubtotal();

    // Assert
    expect(subtotal).toBe(5);
  });

  it('CP-02: acumula un subtotal de 8.75 al agregar dos productos', () => {
    // Arrange
    const carrito = new Carrito();
    const primerProducto = { id: 'P1', nombre: 'Pan', precio: 2.5, cantidad: 2 };
    const segundoProducto = { id: 'P2', nombre: 'Leche', precio: 1.25, cantidad: 3 };

    // Act
    carrito.agregarProducto(primerProducto);
    carrito.agregarProducto(segundoProducto);
    const subtotal = carrito.calcularSubtotal();

    // Assert
    expect(subtotal).toBe(8.75);
  });

  it('CP-06: rechaza un producto con precio negativo e identifica el precio', () => {
    // Arrange
    const carrito = new Carrito();
    const producto = { id: 'P1', nombre: 'Pan', precio: -0.01, cantidad: 1 };

    // Act
    const agregarProducto = () => carrito.agregarProducto(producto);

    // Assert
    expect(agregarProducto).toThrow(/precio/i);
  });

  it('CP-08: rechaza una cantidad igual a cero e identifica la cantidad', () => {
    // Arrange
    const carrito = new Carrito();
    const producto = { id: 'P1', nombre: 'Pan', precio: 2.5, cantidad: 0 };

    // Act
    const agregarProducto = () => carrito.agregarProducto(producto);

    // Assert
    expect(agregarProducto).toThrow(/cantidad/i);
  });

  it('CP-09 parcial: devuelve cero como subtotal de un carrito vacío', () => {
    // Arrange
    const carrito = new Carrito();

    // Act
    const subtotal = carrito.calcularSubtotal();

    // Assert
    expect(subtotal).toBe(0);
  });

  it('CP-11: redondea a 1.01 un subtotal calculado a partir de 1.005', () => {
    // Arrange
    const carrito = new Carrito();
    const producto = { id: 'P1', nombre: 'Producto decimal', precio: 1.005, cantidad: 1 };

    // Act
    carrito.agregarProducto(producto);
    const subtotal = carrito.calcularSubtotal();

    // Assert
    expect(subtotal).toBe(1.01);
  });

  it.each([
    ['sin ID', { nombre: 'Pan', precio: 2.5, cantidad: 1 }],
    ['con ID vacío', { id: '', nombre: 'Pan', precio: 2.5, cantidad: 1 }],
  ])('CP-27: rechaza un producto %s e identifica el ID', (_escenario, producto) => {
    // Arrange
    const carrito = new Carrito();

    // Act
    const agregarProducto = () => carrito.agregarProducto(producto);

    // Assert
    expect(agregarProducto).toThrow(/\bID\b/i);
  });
});

describe('Ciclo 2: descuentos y cálculo del total', () => {
  it('CP-09 restante: devuelve cero como total de un carrito vacío', () => {
    // Arrange
    const carrito = new Carrito();

    // Act
    const total = carrito.calcularTotal();

    // Assert
    expect(total).toBe(0);
  });

  it('CP-12: calcula 19.99 como total sin descuento', () => {
    // Arrange
    const carrito = new Carrito();
    const producto = { id: 'P1', nombre: 'Producto', precio: 19.99, cantidad: 1 };

    // Act
    carrito.agregarProducto(producto);
    const total = carrito.calcularTotal();

    // Assert
    expect(total).toBe(19.99);
  });

  it('CP-13: calcula 17.99 al aplicar 10 % de descuento sobre 19.99', () => {
    // Arrange
    const carrito = new Carrito();
    const producto = { id: 'P1', nombre: 'Producto', precio: 19.99, cantidad: 1 };

    // Act
    carrito.agregarProducto(producto);
    carrito.aplicarDescuento(10);
    const total = carrito.calcularTotal();

    // Assert
    expect(total).toBe(17.99);
  });

  it('CP-14: mantiene un total de 25 al aplicar 0 % de descuento', () => {
    // Arrange
    const carrito = new Carrito();
    const producto = { id: 'P1', nombre: 'Producto', precio: 25, cantidad: 1 };

    // Act
    carrito.agregarProducto(producto);
    carrito.aplicarDescuento(0);
    const total = carrito.calcularTotal();

    // Assert
    expect(total).toBe(25);
  });

  it('CP-15: devuelve cero al aplicar 100 % de descuento', () => {
    // Arrange
    const carrito = new Carrito();
    const producto = { id: 'P1', nombre: 'Producto', precio: 25, cantidad: 1 };

    // Act
    carrito.agregarProducto(producto);
    carrito.aplicarDescuento(100);
    const total = carrito.calcularTotal();

    // Assert
    expect(total).toBe(0);
  });

  it('CP-16: reemplaza 10 % por 20 % y calcula un total de 40 sobre 50', () => {
    // Arrange
    const carrito = new Carrito();
    const producto = { id: 'P1', nombre: 'Producto', precio: 50, cantidad: 1 };

    // Act
    carrito.agregarProducto(producto);
    carrito.aplicarDescuento(10);
    carrito.aplicarDescuento(20);
    const total = carrito.calcularTotal();

    // Assert
    expect(total).toBe(40);
  });

  it.each([
    ['-0.01 %', -0.01],
    ['100.01 %', 100.01],
  ])(
    'CP-17: rechaza el descuento %s y conserva el estado anterior',
    (_escenario, porcentajeInvalido) => {
      // Arrange
      const carrito = new Carrito();
      const producto = { id: 'P1', nombre: 'Producto', precio: 50, cantidad: 1 };
      carrito.agregarProducto(producto);
      carrito.aplicarDescuento(10);
      const subtotalAnterior = carrito.calcularSubtotal();
      const totalAnterior = carrito.calcularTotal();

      // Act
      const aplicarDescuento = () => carrito.aplicarDescuento(porcentajeInvalido);

      // Assert
      expect(aplicarDescuento).toThrow(/\bdescuento\b/i);
      expect(carrito.calcularSubtotal()).toBe(subtotalAnterior);
      expect(carrito.calcularTotal()).toBe(totalAnterior);
    },
  );

  it('CP-25: calcula 6.67 al aplicar 33.33 % de descuento sobre 10', () => {
    // Arrange
    const carrito = new Carrito();
    const producto = { id: 'P1', nombre: 'Producto', precio: 10, cantidad: 1 };

    // Act
    carrito.agregarProducto(producto);
    carrito.aplicarDescuento(33.33);
    const total = carrito.calcularTotal();

    // Assert
    expect(total).toBe(6.67);
  });
});

describe('Ciclo 3: actualización y eliminación de productos', () => {
  it('CP-19: actualiza la cantidad de 2 a 5 y calcula un subtotal de 15', () => {
    // Arrange
    const carrito = new Carrito();
    const producto = { id: 'P1', nombre: 'Producto', precio: 3, cantidad: 2 };
    carrito.agregarProducto(producto);

    // Act
    carrito.actualizarCantidad('P1', 5);
    const subtotal = carrito.calcularSubtotal();

    // Assert
    expect(subtotal).toBe(15);
  });

  it.each([0, -1, 1.5, '3', NaN, Infinity])(
    'CP-20: rechaza la cantidad inválida %s y conserva los importes anteriores',
    (cantidadInvalida) => {
      // Arrange
      const carrito = new Carrito();
      const producto = { id: 'P1', nombre: 'Producto', precio: 3, cantidad: 2 };
      carrito.agregarProducto(producto);
      carrito.aplicarDescuento(10);
      const subtotalAnterior = carrito.calcularSubtotal();
      const totalAnterior = carrito.calcularTotal();

      // Act
      const actualizarCantidad = () =>
        carrito.actualizarCantidad('P1', cantidadInvalida);

      // Assert
      expect(actualizarCantidad).toThrow(/\bcantidad\b/i);
      expect(carrito.calcularSubtotal()).toBe(subtotalAnterior);
      expect(carrito.calcularTotal()).toBe(totalAnterior);
    },
  );

  it('CP-21: rechaza actualizar un producto inexistente y conserva los importes', () => {
    // Arrange
    const carrito = new Carrito();
    const producto = { id: 'P1', nombre: 'Producto', precio: 3, cantidad: 2 };
    carrito.agregarProducto(producto);
    carrito.aplicarDescuento(10);
    const subtotalAnterior = carrito.calcularSubtotal();
    const totalAnterior = carrito.calcularTotal();

    // Act
    const actualizarCantidad = () => carrito.actualizarCantidad('PX', 5);

    // Assert
    expect(actualizarCantidad).toThrow(/producto.*(inexistente|no existe)/i);
    expect(carrito.calcularSubtotal()).toBe(subtotalAnterior);
    expect(carrito.calcularTotal()).toBe(totalAnterior);
  });

  it('CP-22: elimina P1 y recalcula los importes únicamente con P2', () => {
    // Arrange
    const carrito = new Carrito();
    const primerProducto = { id: 'P1', nombre: 'Producto 1', precio: 10, cantidad: 1 };
    const segundoProducto = { id: 'P2', nombre: 'Producto 2', precio: 5, cantidad: 2 };
    carrito.agregarProducto(primerProducto);
    carrito.agregarProducto(segundoProducto);
    carrito.aplicarDescuento(10);

    // Act
    carrito.eliminarProducto('P1');
    const subtotal = carrito.calcularSubtotal();
    const total = carrito.calcularTotal();

    // Assert
    expect(subtotal).toBe(10);
    expect(total).toBe(9);
  });

  it('CP-23: elimina el último producto y deja subtotal y total en cero', () => {
    // Arrange
    const carrito = new Carrito();
    const producto = { id: 'P1', nombre: 'Producto', precio: 10, cantidad: 2 };
    carrito.agregarProducto(producto);
    carrito.aplicarDescuento(10);

    // Act
    carrito.eliminarProducto('P1');
    const subtotal = carrito.calcularSubtotal();
    const total = carrito.calcularTotal();

    // Assert
    expect(subtotal).toBe(0);
    expect(total).toBe(0);
  });

  it('CP-24: rechaza eliminar un producto inexistente y conserva los importes', () => {
    // Arrange
    const carrito = new Carrito();
    const producto = { id: 'P1', nombre: 'Producto', precio: 10, cantidad: 2 };
    carrito.agregarProducto(producto);
    carrito.aplicarDescuento(10);
    const subtotalAnterior = carrito.calcularSubtotal();
    const totalAnterior = carrito.calcularTotal();

    // Act
    const eliminarProducto = () => carrito.eliminarProducto('PX');

    // Assert
    expect(eliminarProducto).toThrow(/producto.*(inexistente|no existe)/i);
    expect(carrito.calcularSubtotal()).toBe(subtotalAnterior);
    expect(carrito.calcularTotal()).toBe(totalAnterior);
  });
});
