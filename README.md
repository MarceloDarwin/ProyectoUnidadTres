# Carrito de compras con TDD

Proyecto académico de la asignatura Verificación y Validación de Software. Implementa un carrito de compras en JavaScript mediante desarrollo dirigido por pruebas (TDD), Vitest y el principio KISS. Permite agregar, actualizar y eliminar productos, aplicar descuentos y calcular subtotal y total con validaciones explícitas.

## Estado del proyecto

Implementación finalizada localmente: 50 pruebas aprobadas y 100 % de cobertura estructural en sentencias, ramas, funciones y líneas. Los 27 casos documentados están automatizados; algunos usan pruebas parametrizadas y, por ello, generan varias ejecuciones.

## Requisitos funcionales oficiales

| ID | Requisito |
| --- | --- |
| RF-01 | Agregar productos con ID, nombre, precio y cantidad positiva. |
| RF-02 | Calcular subtotal y total. |
| RF-03 | Aplicar descuentos válidos de 0 a 100 % sin generar totales negativos. |
| RF-04 | Actualizar cantidades y eliminar productos. |
| RF-05 | Rechazar precios negativos, cantidades inválidas y descuentos fuera de rango mediante errores claros. |

## Decisiones complementarias de diseño

Estas reglas complementan los requisitos oficiales para hacer verificable el comportamiento del laboratorio:

- El ID debe ser obligatorio, no vacío y único; el nombre no puede estar vacío.
- El precio debe ser numérico, finito y no negativo.
- Las cantidades deben ser números enteros positivos.
- Los descuentos deben ser números finitos entre 0 y 100 %, inclusive.
- Un nuevo descuento reemplaza al anterior.
- El subtotal y el total se redondean a dos decimales.
- Un carrito vacío tiene subtotal y total iguales a cero.
- Actualizar o eliminar un producto inexistente produce un error claro.
- Una operación inválida no modifica el estado previo del carrito.

## Arquitectura final

El diseño mantiene una única clase `Carrito`, ubicada en `src/carrito.js`, con estado privado para productos y descuento. Expone los siguientes métodos públicos:

- `agregarProducto()`
- `calcularSubtotal()`
- `calcularTotal()`
- `aplicarDescuento()`
- `actualizarCantidad()`
- `eliminarProducto()`

Las pruebas se encuentran en `tests/carrito.test.js`; las ejecuciones verificables se conservan en `evidencias/ejecuciones.txt`. Los métodos privados concentran validación, búsqueda y redondeo sin ampliar la interfaz pública.

## Casos de prueba previstos

Los siguientes 27 casos constituyen la especificación y trazabilidad de las pruebas. Cuando una entrada enumera varios valores equivalentes, se implementa mediante pruebas parametrizadas.

| ID | Requisito | Tipo de caso | Escenario | Resultado esperado |
| --- | --- | --- | --- | --- |
| CP-01 | RF-01, RF-02 | Normal | Agregar `{ id: "P1", nombre: "Pan", precio: 2.50, cantidad: 2 }` y calcular el subtotal. | La operación se acepta y el subtotal resultante es 5.00. |
| CP-02 | RF-01, RF-02 | Normal | Agregar P1 a 2.50 × 2 y P2 a 1.25 × 3. | Ambos productos quedan almacenados y el subtotal es 8.75. |
| CP-03 | RF-01 | Borde | Agregar un producto con precio 0 y cantidad 1. | El producto se acepta y aporta 0.00 al subtotal. |
| CP-04 | RF-01, RF-05 | Inválido | Intentar agregar otro producto con un ID ya existente. | Se lanza un error que identifica el ID duplicado y el carrito conserva exactamente su estado anterior. |
| CP-05 | RF-01, RF-05 | Inválido | Intentar agregar un producto con nombre vacío o compuesto solo por espacios. | Se lanza un error que identifica el nombre inválido y no se agrega el producto. |
| CP-06 | RF-01, RF-05 | Inválido | Intentar agregar un producto con precio -0.01. | Se lanza un error que identifica el precio negativo y el carrito no cambia. |
| CP-07 | RF-01, RF-05 | Inválido | Usar como precio `NaN`, `Infinity`, `"10"` o `null`. | Cada valor produce un error que identifica un precio no numérico o no finito, sin modificar el carrito. |
| CP-08 | RF-01, RF-05 | Inválido | Usar como cantidad 0, -1, 1.5, `"2"`, `NaN` o `Infinity`. | Cada valor produce un error que identifica una cantidad no entera positiva, sin modificar el carrito. |
| CP-09 | RF-02 | Borde | Calcular subtotal y total en un carrito vacío sin descuento. | Ambos resultados son 0.00. |
| CP-10 | RF-02 | Normal | Calcular el subtotal de un producto a 12.50 con cantidad 4. | El subtotal es 50.00. |
| CP-11 | RF-02 | Borde | Calcular el subtotal de un producto a 1.005 con cantidad 1. | El subtotal se redondea a 1.01. |
| CP-12 | RF-02 | Normal | Calcular el total sin haber aplicado descuento para un subtotal de 19.99. | El total es 19.99. |
| CP-13 | RF-02, RF-03 | Normal | Aplicar 10 % de descuento a un subtotal de 19.99. | El total es 17.99 después de redondear a dos decimales. |
| CP-14 | RF-03 | Borde | Aplicar un descuento de 0 % a un subtotal de 25.00. | El descuento se acepta y el total permanece en 25.00. |
| CP-15 | RF-03 | Borde | Aplicar un descuento de 100 % a un subtotal de 25.00. | El descuento se acepta y el total es 0.00, nunca negativo. |
| CP-16 | RF-03 | Normal | Aplicar 10 % y luego 20 % a un subtotal de 50.00. | El segundo descuento reemplaza al primero y el total es 40.00. |
| CP-17 | RF-03, RF-05 | Inválido | Intentar aplicar -0.01 % o 100.01 %. | Cada valor produce un error de rango y se conserva el descuento y el estado anteriores. |
| CP-18 | RF-03, RF-05 | Inválido | Intentar aplicar `NaN`, `Infinity`, `"10"` o `null` como descuento. | Cada valor produce un error que identifica un descuento no numérico o no finito y el estado no cambia. |
| CP-19 | RF-04 | Normal | Cambiar de 2 a 5 la cantidad de un producto a 3.00. | La cantidad queda en 5 y el subtotal resultante es 15.00. |
| CP-20 | RF-04, RF-05 | Inválido | Actualizar una cantidad a 0, -1, 1.5, `"3"`, `NaN` o `Infinity`. | Cada valor produce un error de cantidad; el producto y los importes conservan sus valores anteriores. |
| CP-21 | RF-04 | Inválido | Actualizar el producto inexistente `PX`. | Se lanza un error que identifica el producto inexistente y el carrito no cambia. |
| CP-22 | RF-04 | Normal | Eliminar P1 de un carrito que contiene P1 y P2. | P1 deja de existir, P2 permanece intacto y los importes se recalculan solo con P2. |
| CP-23 | RF-04 | Borde | Eliminar el único producto del carrito. | El carrito queda vacío y tanto subtotal como total son 0.00. |
| CP-24 | RF-04 | Inválido | Eliminar el producto inexistente `PX`. | Se lanza un error que identifica el producto inexistente y el carrito conserva su estado anterior. |
| CP-25 | RF-02, RF-03 | Borde | Aplicar 33.33 % de descuento a un subtotal de 10.00. | El total se redondea a 6.67. |
| CP-26 | RF-05 | Inválido | Tras tener productos y descuento válidos, intentar agregar un producto con precio negativo. | Se lanza un error y productos, cantidades, descuento, subtotal y total permanecen sin cambios. |
| CP-27 | RF-01 | Inválido | Agregar un producto sin ID o con ID vacío. | Se lanza un error claro que identifica el ID inválido y el carrito conserva su estado anterior. |

## Ambigüedades aclaradas durante el diseño

Estas aclaraciones se registran como insumo posible para una reflexión posterior, no como una reflexión académica definitiva:

- Un ID duplicado se rechaza; agregar el mismo ID no acumula cantidades ni reemplaza el producto existente.
- Como los requisitos no fijan un tipo concreto para el ID, los casos utilizan cadenas y consideran duplicado el mismo valor de ID. No se añade una conversión implícita de tipos.
- “Nombre no vacío” se interpreta como una cadena que conserva al menos un carácter distinto de espacio después de retirar espacios de los extremos.
- Los errores deben identificar el dato o producto que causó el rechazo. El texto literal de cada mensaje se concretará en el ciclo TDD correspondiente.
- El subtotal se obtiene sumando precio por cantidad y redondeando el resultado a dos decimales. El total aplica el descuento vigente y vuelve a redondear a dos decimales.
- Los casos con varias entradas inválidas equivalentes podrán expresarse mediante pruebas parametrizadas sin alterar su trazabilidad.

## Herramientas y entorno

Versiones utilizadas y verificadas localmente:

- Windows 10.0.26200.9974.
- Node.js 24.19.0.
- npm 11.17.0.
- Git 2.52.0.windows.1.
- Vitest 5.1.2.
- `@vitest/coverage-v8` 5.1.2.

Node.js 24.19.0 satisface el rango declarado por Vitest 5.1.2: `^22.12.0 || ^24.0.0 || >=26.0.0`. El proveedor de cobertura 5.1.2 declara como dependencia par exactamente Vitest 5.1.2.

## Instalación y reproducción desde cero

Se requiere Node.js 24 y npm. Tras clonar el repositorio, la instalación reproducible usa el archivo `package-lock.json`:

```bash
npm ci
npm test
npm run coverage
```

En Windows PowerShell, si la política de ejecución bloquea `npm.ps1`, se utilizan los ejecutables `.cmd`:

```powershell
npm.cmd ci
npm.cmd test
npm.cmd run coverage
```

`npm test` ejecuta Vitest una sola vez. `npm run coverage` ejecuta las pruebas con el proveedor V8 y genera el reporte local en `coverage/`.

## Resultados definitivos locales

- Archivos de prueba: 1 aprobado.
- Pruebas: 50 aprobadas, 0 fallidas.
- Sentencias: 100 % (36/36).
- Ramas: 100 % (29/29).
- Funciones: 100 % (13/13).
- Líneas: 100 % (36/36).
- Casos documentados: CP-01 a CP-27 automatizados y trazables.

## Ciclos TDD

1. Ciclo 1: incorporación de productos, validaciones básicas y cálculo del subtotal.
2. Ciclo 2: aplicación y sustitución de descuentos, cálculo y redondeo del total.
3. Ciclo 3: actualización de cantidades y eliminación de productos por ID.

Cada ciclo siguió RED, GREEN y REFACTOR. La Instrucción 04 completó entradas inválidas, conservación del estado, trazabilidad y cobertura sin agregar funcionalidades ajenas a los requisitos.

## Integración continua

El workflow `.github/workflows/ci.yml` se activa con `push` y `pull_request` en `ubuntu-latest`. Utiliza Node.js 24, instala de forma reproducible con `npm ci` y ejecuta `npm test` y `npm run coverage`. Emplea las acciones oficiales `actions/checkout@v7` y `actions/setup-node@v7`.

La configuración fue auditada localmente, pero todavía no se afirma una ejecución satisfactoria en GitHub Actions; esa comprobación requiere publicar el repositorio y observar una ejecución remota.

## Limitaciones conocidas

- Los importes usan números de punto flotante de JavaScript y redondeo a dos decimales; no se implementa una biblioteca decimal.
- Los productos se almacenan por referencia, pues no se autorizó clonación defensiva.
- No existe persistencia, interfaz gráfica, autenticación ni comunicación con servicios externos.
- El reporte `coverage/` y `node_modules/` son artefactos locales excluidos de Git.
- Las evidencias históricas anteriores a la anonimización contienen rutas locales personales y deben sanearse antes de publicar el historial.
