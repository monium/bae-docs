---
icon: lucide/chart-column
---

# UT7 · Consultas II: agregación e informes

!!! abstract "Propuesta didáctica"
    **RA3** · Consulta la información almacenada en una base de datos. **7 h.**

    Criterios: RA3.e, RA3.g.

## 1. Funciones de agregación

| Función | Devuelve |
|---|---|
| `COUNT(*)` | Número de filas |
| `COUNT(columna)` | Filas con valor no nulo |
| `SUM` | Suma |
| `AVG` | Media |
| `MIN` / `MAX` | Mínimo / máximo |

```sql
SELECT COUNT(*) AS total_clientes FROM clientes;
SELECT ROUND(AVG(saldo), 2) AS saldo_medio FROM cuentas;
SELECT MIN(fecha) AS primera_operacion, MAX(fecha) AS ultima_operacion FROM operaciones;
```

`COUNT(*)` cuenta filas; `COUNT(telefono)` no cuenta los `NULL`.

## 2. GROUP BY

Agrupa filas que comparten un valor.

```sql
SELECT perfil_riesgo, COUNT(*) AS clientes
FROM clientes
GROUP BY perfil_riesgo
ORDER BY clientes DESC;
```

```sql
SELECT p.tipo,
       COUNT(o.id) AS operaciones,
       ROUND(SUM(o.cantidad * o.precio), 2) AS importe
FROM productos p
JOIN operaciones o ON o.id_producto = p.id
WHERE o.estado = 'ejecutada'
GROUP BY p.tipo
ORDER BY importe DESC;
```

Regla: toda columna del `SELECT` que no esté dentro de una función de agregación debe aparecer en `GROUP BY`.

## 3. HAVING

`WHERE` filtra filas antes de agrupar; `HAVING` filtra grupos después.

```sql
SELECT c.nombre, c.apellidos, ROUND(SUM(cu.saldo), 2) AS patrimonio
FROM clientes c
JOIN cuentas cu ON cu.id_cliente = c.id
GROUP BY c.id, c.nombre, c.apellidos
HAVING SUM(cu.saldo) > 30000
ORDER BY patrimonio DESC;
```

## 4. Orden de ejecución

```text
FROM → JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT
```

Por eso no puedes usar un alias del `SELECT` en `WHERE` en muchos motores, pero sí en `ORDER BY`.

## 5. Funciones ventana

Una función ventana calcula un valor por fila sin colapsar el resultado.

```sql
SELECT p.nombre,
       p.tipo,
       COUNT(o.id) AS operaciones,
       ROW_NUMBER() OVER (PARTITION BY p.tipo ORDER BY COUNT(o.id) DESC) AS posicion
FROM productos p
LEFT JOIN operaciones o ON o.id_producto = p.id
GROUP BY p.id, p.nombre, p.tipo
ORDER BY p.tipo, posicion;
```

```sql
SELECT fecha,
       precio,
       ROUND(AVG(precio) OVER (ORDER BY fecha ROWS BETWEEN 2 PRECEDING AND CURRENT ROW), 2) AS media_movil
FROM cotizaciones
WHERE id_producto = 1
ORDER BY fecha;
```

| Función | Uso |
|---|---|
| `ROW_NUMBER` | Número consecutivo |
| `RANK` | Ranking con huecos |
| `DENSE_RANK` | Ranking sin huecos |
| `LAG` / `LEAD` | Fila anterior / siguiente |
| `SUM() OVER` | Acumulado |
| `AVG() OVER` | Media móvil |

## 6. Vistas de informe

```sql
CREATE VIEW informe_cartera AS
SELECT c.id AS id_cliente,
       c.nombre || ' ' || c.apellidos AS cliente,
       p.tipo,
       ROUND(SUM(pos.cantidad * pos.precio_medio), 2) AS valor
FROM clientes c
JOIN cuentas cu ON cu.id_cliente = c.id
JOIN posiciones pos ON pos.id_cuenta = cu.id
JOIN productos p ON p.id = pos.id_producto
GROUP BY c.id, c.nombre, c.apellidos, p.tipo;
```

```sql
SELECT cliente, tipo, valor
FROM informe_cartera
ORDER BY valor DESC;
```

## 7. Pivot manual con CASE

```sql
SELECT p.tipo,
       SUM(CASE WHEN o.tipo = 'compra' THEN 1 ELSE 0 END) AS compras,
       SUM(CASE WHEN o.tipo = 'venta' THEN 1 ELSE 0 END) AS ventas
FROM productos p
LEFT JOIN operaciones o ON o.id_producto = p.id
GROUP BY p.tipo;
```

## Laboratorio · Importe por tipo de producto

<div class="sql-lab">
<script type="application/json">
{
  "title": "Importe operado por tipo",
  "prompt": "Calcula, para operaciones ejecutadas, el número de operaciones y el importe total (cantidad × precio) por tipo de producto. Ordena de mayor a menor importe.",
  "solution": "SELECT p.tipo, COUNT(o.id) AS operaciones, ROUND(SUM(o.cantidad * o.precio), 2) AS importe FROM productos p JOIN operaciones o ON o.id_producto = p.id WHERE o.estado = 'ejecutada' GROUP BY p.tipo ORDER BY importe DESC",
  "ordered": true,
  "hint": "Agrupa por p.tipo y usa SUM(o.cantidad * o.precio)."
}
</script>
</div>

## Laboratorio · Patrimonio por cliente

<div class="sql-lab">
<script type="application/json">
{
  "title": "Clientes con más de 30000 €",
  "prompt": "Suma el saldo de todas las cuentas de cada cliente y muestra solo los que superan 30000 €, ordenados de mayor a menor.",
  "solution": "SELECT c.nombre, c.apellidos, ROUND(SUM(cu.saldo), 2) AS patrimonio FROM clientes c JOIN cuentas cu ON cu.id_cliente = c.id GROUP BY c.id, c.nombre, c.apellidos HAVING SUM(cu.saldo) > 30000 ORDER BY patrimonio DESC",
  "ordered": true,
  "hint": "GROUP BY cliente y HAVING sobre SUM(cu.saldo)."
}
</script>
</div>

## Actividades

### Práctica guiada · Informe mensual

1. Número de operaciones por estado.
2. Saldo total por oficina.
3. Comisión media por tipo de producto.
4. Cliente con mayor patrimonio.
5. Producto con más operaciones.
6. Media móvil de las cotizaciones del producto 1.
7. Ranking de clientes por número de operaciones.
8. Informe de posiciones por tipo de producto.

??? success "Soluciones orientativas"
    ```sql
    SELECT estado, COUNT(*) FROM operaciones GROUP BY estado;
    SELECT o.ciudad, ROUND(SUM(cu.saldo), 2) FROM oficinas o JOIN clientes c ON c.id_oficina = o.id JOIN cuentas cu ON cu.id_cliente = c.id GROUP BY o.id, o.ciudad;
    SELECT p.tipo, ROUND(AVG(p.comision), 4) FROM productos p GROUP BY p.tipo;
    SELECT c.nombre, c.apellidos, SUM(cu.saldo) AS patrimonio FROM clientes c JOIN cuentas cu ON cu.id_cliente = c.id GROUP BY c.id, c.nombre, c.apellidos ORDER BY patrimonio DESC LIMIT 1;
    SELECT p.nombre, COUNT(o.id) FROM productos p JOIN operaciones o ON o.id_producto = p.id GROUP BY p.id, p.nombre ORDER BY COUNT(o.id) DESC LIMIT 1;
    SELECT fecha, precio, ROUND(AVG(precio) OVER (ORDER BY fecha ROWS BETWEEN 2 PRECEDING AND CURRENT ROW), 2) FROM cotizaciones WHERE id_producto = 1 ORDER BY fecha;
    SELECT c.nombre, c.apellidos, COUNT(o.id) AS operaciones, RANK() OVER (ORDER BY COUNT(o.id) DESC) AS ranking FROM clientes c JOIN cuentas cu ON cu.id_cliente = c.id JOIN operaciones o ON o.id_cuenta = cu.id GROUP BY c.id, c.nombre, c.apellidos;
    SELECT p.tipo, SUM(pos.cantidad * pos.precio_medio) FROM posiciones pos JOIN productos p ON p.id = pos.id_producto GROUP BY p.tipo;
    ```

### Reto · Cuadro de mando

Diseña una vista `cuadro_mando` con: patrimonio total, número de clientes activos, número de operaciones ejecutadas y comisión media. Después consulta la vista.

## Autoevaluación

<div class="quiz">
<script type="application/json">
{
  "title": "UT7 · Agregación",
  "questions": [
    {"q": "¿Qué diferencia hay entre WHERE y HAVING?", "options": ["WHERE filtra filas; HAVING filtra grupos", "Son iguales", "HAVING filtra filas", "WHERE filtra grupos"], "answer": 0, "explain": "HAVING se aplica después de GROUP BY."},
    {"q": "¿Qué cuenta COUNT(*)?", "options": ["Todas las filas", "Solo las no nulas", "Solo las distintas", "Los grupos"], "answer": 0, "explain": "COUNT(*) cuenta filas."},
    {"q": "¿Qué función calcula un ranking con huecos?", "options": ["RANK", "ROW_NUMBER", "DENSE_RANK", "LAG"], "answer": 0, "explain": "RANK deja huecos en empates."},
    {"q": "¿Qué cláusula agrupa?", "options": ["GROUP BY", "ORDER BY", "WHERE", "LIMIT"], "answer": 0, "explain": "GROUP BY forma grupos."},
    {"q": "¿Qué vista guarda una consulta?", "options": ["CREATE VIEW", "CREATE TABLE", "CREATE INDEX", "CREATE TRIGGER"], "answer": 0, "explain": "La vista es una consulta guardada."},
    {"q": "¿Qué función ventana obtiene la fila anterior?", "options": ["LAG", "LEAD", "RANK", "SUM"], "answer": 0, "explain": "LAG accede a la fila anterior."}
  ]
}
</script>
</div>

## Resumen

- Los agregados resumen filas.
- `GROUP BY` forma grupos y `HAVING` los filtra.
- Las funciones ventana calculan por fila sin perder detalle.
- Las vistas simplifican informes.
- `CASE` permite pivotes manuales.
