---
icon: lucide/building-2
---

# Caso InverBank

InverBank es un banco ficticio con oficinas en Canarias, Madrid y Lisboa. Gestiona clientes, cuentas, productos de inversión, operaciones, posiciones y cotizaciones. Todos los ejemplos de las unidades usan esta base de datos.

## Esquema

| Tabla | Contenido |
|---|---|
| `oficinas` | Sucursales |
| `gestoras` | Empresas que gestionan productos |
| `gestores` | Empleados que asesoran |
| `clientes` | Titulares y perfil de riesgo |
| `productos` | Catálogo general |
| `fondos` | Subtipo: benchmark y gestión |
| `etfs` | Subtipo: índice y replicación |
| `criptos` | Subtipo: red y capitalización |
| `metales` | Subtipo: oro, plata, platino |
| `cuentas_remuneradas` | Subtipo: TIN y plazo |
| `cuentas` | Cuentas bancarias |
| `operaciones` | Compras, ventas, ingresos, retiradas |
| `posiciones` | Cartera actual por cuenta y producto |
| `cotizaciones` | Precio por producto y fecha |
| `watchlist` | Productos seguidos por clientes |
| `auditoria` | Trazabilidad de cambios |

## Relaciones principales

```mermaid
erDiagram
  OFICINA ||--o{ CLIENTE : atiende
  OFICINA ||--o{ GESTOR : emplea
  GESTORA ||--o{ PRODUCTO : gestiona
  CLIENTE ||--o{ CUENTA : posee
  CUENTA ||--o{ OPERACION : registra
  PRODUCTO ||--o{ OPERACION : interviene
  CUENTA ||--o{ POSICION : tiene
  PRODUCTO ||--o{ POSICION : aparece
  PRODUCTO ||--o{ COTIZACION : cotiza
  CLIENTE }o--o{ PRODUCTO : sigue
```

## Scripts

- [`inverbank.sql`](../assets/db/inverbank.sql): esquema y datos para SQLite.
- [`inverbank-postgres.sql`](../assets/db/inverbank-postgres.sql): versión para PostgreSQL.
- [`inverbank.sqlite`](../assets/db/inverbank.sqlite): base lista para usar.
- [`inverbank-mongodb.js`](../assets/db/inverbank-mongodb.js): datos de ejemplo para MongoDB.

## Primeras consultas

```sql
-- Clientes y patrimonio
SELECT c.nombre, c.apellidos, ROUND(SUM(cu.saldo), 2) AS patrimonio
FROM clientes c
JOIN cuentas cu ON cu.id_cliente = c.id
GROUP BY c.id, c.nombre, c.apellidos
ORDER BY patrimonio DESC;

-- Productos por tipo
SELECT tipo, COUNT(*) AS productos
FROM productos
GROUP BY tipo
ORDER BY productos DESC;

-- Operaciones con cliente y producto
SELECT c.nombre, p.nombre AS producto, o.tipo, o.cantidad, o.precio, o.fecha
FROM operaciones o
JOIN cuentas cu ON cu.id = o.id_cuenta
JOIN clientes c ON c.id = cu.id_cliente
JOIN productos p ON p.id = o.id_producto
ORDER BY o.fecha DESC;
```

## Perfiles de riesgo

| Perfil | Riesgo máximo orientativo |
|---|---|
| Conservador | 3 |
| Moderado | 5 |
| Agresivo | 7 |

Esta regla no se puede expresar con un `CHECK` simple porque relaciona al cliente con el producto; se implementa con un trigger o un procedimiento.
