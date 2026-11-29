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
