---
icon: lucide/layers
---

# UT8 · Consultas III: subconsultas y optimización

!!! abstract "Propuesta didáctica"
    **RA3** · Consulta la información almacenada en una base de datos. **6 h.**

    Criterios: RA3.f, RA3.g, RA3.h.

## 1. Subconsultas

Una subconsulta es una consulta dentro de otra. Puede devolver un valor, una columna o una tabla.

### Escalar

```sql
SELECT nombre, apellidos, saldo
FROM cuentas
WHERE saldo > (SELECT AVG(saldo) FROM cuentas);
```

### Con IN

```sql
SELECT nombre, apellidos
FROM clientes
WHERE id IN (
    SELECT id_cliente FROM cuentas WHERE tipo = 'inversión'
);
```

### Con EXISTS

```sql
SELECT c.nombre, c.apellidos
FROM clientes c
WHERE EXISTS (
    SELECT 1 FROM cuentas cu WHERE cu.id_cliente = c.id
);
```

`EXISTS` se detiene en la primera coincidencia; suele ser eficiente para comprobar existencia.

### Correlacionada

```sql
SELECT p.nombre,
       (SELECT MAX(c.fecha) FROM cotizaciones c WHERE c.id_producto = p.id) AS ultima_cotizacion
FROM productos p;
```

La subconsulta depende de cada fila de `productos`.

### Derivada

```sql
SELECT tipo, ROUND(AVG(total), 2) AS media
FROM (
    SELECT p.tipo, SUM(o.cantidad * o.precio) AS total
    FROM productos p
    JOIN operaciones o ON o.id_producto = p.id
    GROUP BY p.id, p.tipo
) AS por_producto
GROUP BY tipo;
```

## 2. CTE

Una **CTE** (`WITH`) da nombre a una consulta temporal.

```sql
WITH patrimonio AS (
    SELECT c.id, c.nombre, c.apellidos, SUM(cu.saldo) AS total
    FROM clientes c
    JOIN cuentas cu ON cu.id_cliente = c.id
    GROUP BY c.id, c.nombre, c.apellidos
)
SELECT nombre, apellidos, total
FROM patrimonio
WHERE total > (SELECT AVG(total) FROM patrimonio)
ORDER BY total DESC;
```

### CTE recursiva

```sql
WITH RECURSIVE numeros(n) AS (
    SELECT 1
    UNION ALL
    SELECT n + 1 FROM numeros WHERE n < 10
)
SELECT n FROM numeros;
```

## 3. Consultas que implican múltiples selecciones

```sql
SELECT c.nombre,
       c.apellidos,
       (SELECT COUNT(*) FROM cuentas cu WHERE cu.id_cliente = c.id) AS cuentas,
       (SELECT COUNT(*) FROM operaciones o JOIN cuentas cu ON cu.id = o.id_cuenta WHERE cu.id_cliente = c.id) AS operaciones
FROM clientes c
ORDER BY operaciones DESC;
```

## 4. Optimización

### Lee el plan

=== "SQLite"

    ```sql
    EXPLAIN QUERY PLAN
    SELECT * FROM operaciones WHERE id_cuenta = 2;
    ```

=== "PostgreSQL"

    ```sql
    EXPLAIN ANALYZE
    SELECT * FROM operaciones WHERE id_cuenta = 2;
    ```

Busca `SCAN TABLE` (recorrido completo) frente a `SEARCH TABLE ... USING INDEX` (uso de índice).

### Reglas prácticas

- Crea índices en columnas de `WHERE`, `JOIN` y `ORDER BY`.
- Evita funciones sobre columnas indexadas: `WHERE strftime('%Y', fecha) = '2025'` no usa el índice; usa un rango.
- No uses `SELECT *` si no necesitas todas las columnas.
- Filtra lo antes posible.
- Prefiere `EXISTS` a `IN` cuando solo compruebas existencia.
- `UNION ALL` es más barato que `UNION` si no necesitas eliminar duplicados.
- Revisa la selectividad: un índice sobre una columna con dos valores distintos aporta poco.
- Mantén estadísticas actualizadas (`ANALYZE`).

### Ejemplo de reescritura

```sql
-- Evita función sobre la columna
SELECT * FROM operaciones
WHERE strftime('%Y', fecha) = '2025';

-- Mejor: rango que puede usar el índice
SELECT * FROM operaciones
WHERE fecha >= '2025-01-01' AND fecha < '2026-01-01';
```

## Laboratorio · Clientes por encima de la media

<div class="sql-lab">
<script type="application/json">
{
  "title": "Patrimonio por encima de la media",
  "prompt": "Calcula el patrimonio total por cliente y muestra los que superan la media de todos los clientes. Ordena de mayor a menor.",
  "solution": "WITH totales AS (SELECT c.id, c.nombre, c.apellidos, SUM(cu.saldo) AS total FROM clientes c JOIN cuentas cu ON cu.id_cliente = c.id GROUP BY c.id, c.nombre, c.apellidos) SELECT nombre, apellidos, ROUND(total, 2) AS patrimonio FROM totales WHERE total > (SELECT AVG(total) FROM totales) ORDER BY patrimonio DESC",
  "ordered": true,
  "hint": "Primero calcula los totales con una CTE; después compara con AVG(total)."
}
</script>
</div>

## Laboratorio · Productos con operaciones

<div class="sql-lab">
<script type="application/json">
{
  "title": "Productos con al menos una operación",
  "prompt": "Lista los productos que tienen alguna operación usando EXISTS.",
  "solution": "SELECT p.nombre FROM productos p WHERE EXISTS (SELECT 1 FROM operaciones o WHERE o.id_producto = p.id) ORDER BY p.nombre",
  "ordered": true,
  "hint": "EXISTS comprueba si la subconsulta devuelve alguna fila."
}
</script>
</div>

## Actividades

### Práctica guiada · Reescribir consultas

1. Clientes con más de dos cuentas.
2. Productos cuya comisión es superior a la media.
3. Última cotización de cada producto.
4. Clientes sin operaciones.
5. Tipo de producto con mayor importe operado.
6. Consulta con `EXISTS` y otra con `IN` que devuelvan lo mismo.
7. Revisa con `EXPLAIN QUERY PLAN` una consulta sobre `operaciones` y añade el índice adecuado.
8. Compara el plan antes y después del índice.

??? success "Orientaciones"
    Usa `GROUP BY ... HAVING COUNT(*) > 2`, subconsultas escalares, `NOT EXISTS`, CTE y `EXPLAIN QUERY PLAN`. Para la última cotización: `SELECT p.nombre, (SELECT MAX(fecha) FROM cotizaciones c WHERE c.id_producto = p.id) FROM productos p;`. Índice útil: `CREATE INDEX idx_operaciones_cuenta ON operaciones(id_cuenta);`.

### Reto · Optimizar un informe

La consulta siguiente recorre toda la tabla de operaciones y aplica una función a la fecha:

```sql
SELECT *
FROM operaciones
WHERE strftime('%Y', fecha) = '2024'
  AND id_cuenta IN (SELECT id FROM cuentas WHERE tipo = 'inversión');
```

Reescríbela para que use índices y explica el plan resultante.

## Autoevaluación

<div class="quiz">
<script type="application/json">
{
  "title": "UT8 · Subconsultas y optimización",
  "questions": [
    {"q": "¿Qué devuelve una subconsulta escalar?", "options": ["Un único valor", "Una tabla completa", "Varias columnas", "Nada"], "answer": 0, "explain": "Se usa con =, >, <..."},
    {"q": "¿Qué operador comprueba existencia?", "options": ["EXISTS", "IN", "LIKE", "BETWEEN"], "answer": 0, "explain": "EXISTS devuelve verdadero si hay filas."},
    {"q": "¿Qué es una CTE?", "options": ["Una consulta temporal con nombre", "Una tabla física", "Un índice", "Un trigger"], "answer": 0, "explain": "Se define con WITH."},
    {"q": "¿Qué indica EXPLAIN?", "options": ["El plan de ejecución", "El resultado de la consulta", "Los permisos", "Las claves"], "answer": 0, "explain": "Muestra cómo se ejecuta."},
    {"q": "¿Qué consulta puede usar un índice sobre fecha?", "options": ["WHERE fecha >= '2025-01-01'", "WHERE strftime('%Y', fecha) = '2025'", "WHERE UPPER(fecha) = '2025'", "WHERE fecha LIKE '%2025%'"], "answer": 0, "explain": "El rango evita funciones sobre la columna."},
    {"q": "¿Qué es una subconsulta correlacionada?", "options": ["Depende de la fila actual de la consulta externa", "Se ejecuta una sola vez", "No puede usar WHERE", "Solo devuelve un valor"], "answer": 0, "explain": "Se reevalúa por fila."}
  ]
}
</script>
</div>

## Resumen

- Las subconsultas pueden ser escalares, de lista, correlacionadas o derivadas.
- `EXISTS` es útil para comprobar existencia.
- Las CTE mejoran la legibilidad y permiten recursión.
- La optimización empieza por leer el plan y crear índices adecuados.
- Evita funciones sobre columnas indexadas y filtra lo antes posible.
