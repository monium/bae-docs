---
icon: lucide/search
---

# UT6 · Consultas I: selección y joins

!!! abstract "Propuesta didáctica"
    **RA3** · Consulta la información almacenada en una base de datos empleando asistentes, herramientas gráficas y el lenguaje de manipulación de datos. **9 h.**

    Criterios: RA3.a, RA3.b, RA3.c, RA3.d.

## 1. La sentencia SELECT

```sql
SELECT columnas
FROM tabla
WHERE condición
ORDER BY criterio
LIMIT número;
```

El orden lógico de ejecución es: `FROM` → `WHERE` → `GROUP BY` → `HAVING` → `SELECT` → `ORDER BY` → `LIMIT`.

```sql
SELECT nombre, apellidos, perfil_riesgo
FROM clientes;
```

`SELECT *` devuelve todas las columnas; en consultas reales conviene pedir solo las necesarias.

## 2. Filtros

| Operador | Ejemplo |
|---|---|
| `=` | `perfil_riesgo = 'agresivo'` |
| `<>` | `estado <> 'activo'` |
| `>` `<` `>=` `<=` | `saldo >= 30000` |
| `BETWEEN` | `riesgo BETWEEN 3 AND 5` |
| `IN` | `tipo IN ('etf','cripto')` |
| `LIKE` | `nombre LIKE 'A%'` |
| `IS NULL` | `telefono IS NULL` |
| `AND` / `OR` / `NOT` | Combinan condiciones |

```sql
SELECT nombre, apellidos, perfil_riesgo
FROM clientes
WHERE perfil_riesgo = 'agresivo'
  AND id_oficina IN (2, 3);
```

### NULL

`NULL` es ausencia de información. No se compara con `=`.

```sql
SELECT nombre, apellidos
FROM clientes
WHERE telefono IS NULL;
```

### LIKE

| Comodín | Significado |
|---|---|
| `%` | Cualquier secuencia, incluida vacía |
| `_` | Un carácter |

```sql
SELECT nombre FROM clientes WHERE nombre LIKE 'A%';
SELECT nombre FROM clientes WHERE email LIKE '%@example.com';
```

## 3. Ordenación y límite

```sql
SELECT nombre, apellidos, fecha_alta
FROM clientes
ORDER BY fecha_alta DESC, apellidos ASC
LIMIT 5;
```

`DESC` ordena de mayor a menor; `ASC` es el valor por defecto. `LIMIT` recorta el resultado, no pagina por sí solo.

## 4. Funciones útiles

```sql
SELECT UPPER(nombre) AS nombre_mayus,
       LENGTH(email) AS longitud,
       ROUND(saldo, 2) AS saldo_redondeado
FROM clientes
JOIN cuentas ON cuentas.id_cliente = clientes.id;
```

| Función | Uso |
|---|---|
| `UPPER`, `LOWER` | Mayúsculas/minúsculas |
| `LENGTH` | Longitud |
| `SUBSTR` | Subcadena |
| `ROUND` | Redondeo |
| `COALESCE` | Primer valor no nulo |
| `DATE`, `strftime` | Fechas |

## 5. Composiciones internas (INNER JOIN)

`INNER JOIN` devuelve solo las filas con pareja en ambas tablas.

```sql
SELECT c.nombre, c.apellidos, cu.iban, cu.saldo
FROM clientes c
JOIN cuentas cu ON cu.id_cliente = c.id
WHERE cu.saldo > 30000
ORDER BY cu.saldo DESC;
```

```sql
SELECT c.nombre AS cliente,
       p.nombre AS producto,
       o.tipo,
       o.cantidad,
       o.precio,
       o.fecha
FROM operaciones o
JOIN cuentas cu ON cu.id = o.id_cuenta
JOIN clientes c ON c.id = cu.id_cliente
JOIN productos p ON p.id = o.id_producto
ORDER BY o.fecha DESC;
```

### Autojoin

```sql
SELECT a.nombre AS cliente_a, b.nombre AS cliente_b, a.id_oficina
FROM clientes a
JOIN clientes b ON a.id_oficina = b.id_oficina AND a.id < b.id
ORDER BY a.id_oficina, a.nombre;
```

## 6. Composiciones externas

| Join | Devuelve |
|---|---|
| `LEFT JOIN` | Todo el lado izquierdo y las coincidencias del derecho |
| `RIGHT JOIN` | Todo el lado derecho y las coincidencias del izquierdo |
| `FULL OUTER JOIN` | Todo de ambos lados |

Clientes sin cuenta:

```sql
SELECT c.nombre, c.apellidos
FROM clientes c
LEFT JOIN cuentas cu ON cu.id_cliente = c.id
WHERE cu.id IS NULL;
```

Productos sin operaciones:

```sql
SELECT p.nombre
FROM productos p
LEFT JOIN operaciones o ON o.id_producto = p.id
WHERE o.id IS NULL;
```

!!! note "SQLite"
    SQLite moderno soporta `RIGHT JOIN` y `FULL OUTER JOIN`, pero muchas versiones antiguas no. En PostgreSQL están disponibles sin problema.

## 7. Operadores de conjuntos

```sql
SELECT nombre FROM clientes WHERE perfil_riesgo = 'agresivo'
UNION
SELECT nombre FROM clientes WHERE id_oficina = 3;
```

`UNION` elimina duplicados; `UNION ALL` los conserva. `INTERSECT` devuelve la intersección y `EXCEPT` la diferencia.

## Laboratorio · Clientes y cuentas

<div class="sql-lab">
<script type="application/json">
{
  "title": "Clientes con saldo alto",
  "prompt": "Muestra nombre, apellidos, IBAN y saldo de las cuentas con saldo superior a 30000, ordenadas de mayor a menor saldo.",
  "starter": "SELECT ...\nFROM ...\nJOIN ...\nWHERE ...\nORDER BY ...;",
  "solution": "SELECT c.nombre, c.apellidos, cu.iban, cu.saldo FROM clientes c JOIN cuentas cu ON cu.id_cliente = c.id WHERE cu.saldo > 30000 ORDER BY cu.saldo DESC",
  "ordered": true,
  "hint": "Usa JOIN entre clientes y cuentas por id_cliente."
}
</script>
</div>

## Laboratorio · Clientes sin cuenta

<div class="sql-lab">
<script type="application/json">
{
  "title": "Clientes sin cuenta",
  "prompt": "Lista los clientes que no tienen ninguna cuenta. Usa LEFT JOIN y comprueba NULL.",
  "solution": "SELECT c.nombre, c.apellidos FROM clientes c LEFT JOIN cuentas cu ON cu.id_cliente = c.id WHERE cu.id IS NULL",
  "hint": "LEFT JOIN conserva todos los clientes; filtra donde la cuenta es NULL."
}
</script>
</div>

## Actividades

### Práctica guiada · 10 consultas

1. Clientes de la oficina 1 ordenados por apellidos.
2. Productos de tipo `etf` con riesgo 5.
3. Operaciones entre dos fechas.
4. Clientes cuyo email termina en `example.com`.
5. Cuentas con saldo entre 20000 y 50000.
6. Productos con comisión superior a 0,01.
7. Operaciones con estado `pendiente`.
8. Clientes cuyo teléfono es NULL.
9. Cuentas de tipo inversión con su cliente.
10. Productos que no han tenido operaciones.

??? success "Soluciones orientativas"
    ```sql
    SELECT nombre, apellidos FROM clientes WHERE id_oficina = 1 ORDER BY apellidos;
    SELECT nombre FROM productos WHERE tipo = 'etf' AND riesgo = 5;
    SELECT * FROM operaciones WHERE fecha BETWEEN '2024-01-01' AND '2024-06-30';
    SELECT nombre FROM clientes WHERE email LIKE '%@example.com';
    SELECT iban, saldo FROM cuentas WHERE saldo BETWEEN 20000 AND 50000;
    SELECT nombre, comision FROM productos WHERE comision > 0.01;
    SELECT * FROM operaciones WHERE estado = 'pendiente';
    SELECT nombre FROM clientes WHERE telefono IS NULL;
    SELECT c.nombre, cu.iban, cu.saldo FROM clientes c JOIN cuentas cu ON cu.id_cliente = c.id WHERE cu.tipo = 'inversión';
    SELECT p.nombre FROM productos p LEFT JOIN operaciones o ON o.id_producto = p.id WHERE o.id IS NULL;
    ```

### Reto · Cartera por cliente

Muestra el nombre del cliente, el producto, la cantidad y el valor actual (`cantidad * precio_medio`) de cada posición, ordenado por cliente y valor descendente. Redondea a dos decimales.

## Autoevaluación

<div class="quiz">
<script type="application/json">
{
  "title": "UT6 · Consultas I",
  "questions": [
    {"q": "¿Qué cláusula filtra filas antes de agrupar?", "options": ["WHERE", "HAVING", "ORDER BY", "LIMIT"], "answer": 0, "explain": "WHERE filtra filas; HAVING filtra grupos."},
    {"q": "¿Cómo se comprueba un NULL?", "options": ["IS NULL", "= NULL", "<> NULL", "NULL"], "answer": 0, "explain": "NULL se comprueba con IS NULL."},
    {"q": "¿Qué devuelve INNER JOIN?", "options": ["Solo filas con pareja en ambas tablas", "Todas las filas de la izquierda", "Todas las filas de ambas", "Ninguna fila"], "answer": 0, "explain": "INNER JOIN exige coincidencia."},
    {"q": "¿Qué join conserva todos los clientes aunque no tengan cuenta?", "options": ["LEFT JOIN desde clientes", "INNER JOIN", "CROSS JOIN", "RIGHT JOIN desde cuentas"], "answer": 0, "explain": "LEFT JOIN conserva el lado izquierdo."},
    {"q": "¿Qué hace UNION?", "options": ["Combina resultados y elimina duplicados", "Ordena", "Agrupa", "Borra duplicados de la tabla"], "answer": 0, "explain": "UNION ALL conserva duplicados."},
    {"q": "¿Qué comodín representa cualquier secuencia?", "options": ["%", "_", "*", "?"], "answer": 0, "explain": "% es cualquier secuencia."}
  ]
}
</script>
</div>

## Resumen

- `SELECT` proyecta columnas; `WHERE` filtra filas.
- `ORDER BY` ordena y `LIMIT` recorta.
- `INNER JOIN` combina coincidencias; `LEFT JOIN` conserva el lado izquierdo.
- `NULL` requiere `IS NULL`.
- Los operadores de conjuntos combinan resultados.
- Los aliases y las tablas bien nombradas hacen las consultas legibles.
