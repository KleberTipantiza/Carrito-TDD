# Carrito de compras con TDD

Módulo JavaScript de carrito de compras desarrollado con desarrollo dirigido por
pruebas (rojo–verde–refactor), Vitest y GitHub Actions.

## Requisitos previos
- Node.js 20 o superior
- Git

## Instalación
```bash
git clone https://github.com/KleberTipantiza/Carrito-TDD.git
cd carrito-tdd
npm install
```

## Uso de los comandos
- `npm test`: ejecuta todas las pruebas.
- `npm run coverage`: ejecuta las pruebas y genera el reporte de cobertura
  (consola y carpeta `coverage/`).

## Estructura
- `src/carrito.js`: clase `Carrito`
- `tests/carrito.test.js`: pruebas Vitest
- `.github/workflows/ci.yml`: integración continua

## Requisitos funcionales
| ID | Descripción |
|---|---|
| RF-01 | Agregar productos con id, nombre, precio y cantidad positiva |
| RF-02 | Calcular subtotal y total |
| RF-03 | Descuento de 0 a 100 %, sin totales negativos |
| RF-04 | Actualizar cantidades y eliminar productos |
| RF-05 | Rechazar precios negativos, cantidades inválidas y descuentos fuera de rango |

## Decisiones de diseño
- Un ID repetido suma las cantidades.
- Un precio de 0 es válido.
- La cantidad debe ser un entero positivo.
- Los totales se redondean a 2 decimales.

## Integración continua
El workflow ejecuta las pruebas y la cobertura en cada `push` y `pull_request`.