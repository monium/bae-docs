---
icon: lucide/git-merge
---

# INNER JOIN paso a paso

`INNER JOIN` combina filas de dos tablas cuando se cumple una condición. Es la operación que usamos para responder preguntas que necesitan datos de varias tablas a la vez: qué cliente hizo cada pedido, qué alumno está matriculado en cada curso, qué producto aparece en cada línea de factura.

!!! info "Idea clave"
    `INNER JOIN` devuelve **solo las filas que tienen pareja en las dos tablas**. Si un cliente no tiene pedidos, no aparece. Si un pedido no tiene cliente válido, tampoco.

## 1. Las dos tablas

Partimos de este esquema:

```sql
CREATE TABLE clientes (
    id INTEGER PRIMARY KEY,
    nombre TEXT NOT NULL,
    ciudad TEXT
);

CREATE TABLE pedidos (
    id INTEGER PRIMARY KEY,
    id_cliente INTEGER,
    importe REAL,
    fecha TEXT,
    FOREIGN KEY (id_cliente) REFERENCES clientes(id)
);
```

Datos de ejemplo:

| clientes.id | nombre | ciudad |
|---:|---|---|
| 1 | Ana | Santa Cruz |
| 2 | Luis | La Laguna |
| 3 | Marta | Adeje |

| pedidos.id | id_cliente | importe | fecha |
|---:|---:|---:|---|
| 10 | 1 | 100.00 | 2026-01-10 |
| 11 | 1 | 250.00 | 2026-02-15 |
| 12 | 3 | 50.00 | 2026-03-01 |
| 13 | NULL | 75.00 | 2026-03-05 |

- Ana tiene dos pedidos.
- Luis no tiene pedidos.
- Marta tiene uno.
- El pedido 13 no tiene cliente (`NULL`).

## 2. La consulta

```sql
SELECT c.nombre, p.importe, p.fecha
FROM clientes AS c
INNER JOIN pedidos AS p
    ON c.id = p.id_cliente
ORDER BY c.nombre, p.fecha;
```

Resultado:

| nombre | importe | fecha |
|---|---:|---|
| Ana | 100.00 | 2026-01-10 |
| Ana | 250.00 | 2026-02-15 |
| Marta | 50.00 | 2026-03-01 |

Luis no aparece porque no tiene pedidos. El pedido 13 no aparece porque su `id_cliente` es `NULL`.

## 3. Cómo se lee

```text
SELECT   qué columnas quieres ver
FROM     tabla izquierda
INNER JOIN tabla derecha
ON       condición que empareja las filas
WHERE    filtro de filas (opcional)
ORDER BY orden (opcional)
LIMIT    número de filas (opcional)
```

La condición `ON` debe unir **la clave primaria de una tabla con la clave ajena de la otra**:

- `clientes.id` (PK) con `pedidos.id_cliente` (FK).
- `alumnos.id` (PK) con `matriculas.id_alumno` (FK).
- `pedidos.id` (PK) con `lineas.id_pedido` (FK).

!!! warning "No confundas las claves"
    Un error típico es unir `clientes.id` con `pedidos.id`. No es la misma relación: `pedidos.id` es la clave del pedido, no la del cliente. La clave ajena es `pedidos.id_cliente`.

## 4. Alias

Los alias (`c`, `p`) sirven para dos cosas:

1. abreviar;
2. evitar ambigüedades cuando las dos tablas tienen una columna con el mismo nombre.

```sql
SELECT c.id AS id_cliente, c.nombre, p.id AS id_pedido, p.importe
FROM clientes c
INNER JOIN pedidos p ON c.id = p.id_cliente;
```

Si escribes `SELECT id` y las dos tablas tienen `id`, SQLite da un error de **columna ambigua**. Escribe `c.id` o `p.id`.

## 5. Filtrar después del JOIN

Puedes filtrar las filas resultantes con `WHERE`:

```sql
SELECT c.nombre, p.importe
FROM clientes c
INNER JOIN pedidos p ON c.id = p.id_cliente
WHERE p.importe > 100
ORDER BY p.importe DESC;
```

También puedes filtrar en el `ON`, pero no es lo mismo: el `ON` decide qué parejas se forman; el `WHERE` filtra las filas ya formadas. Para un `INNER JOIN`, en muchos casos el resultado coincide; para un `LEFT JOIN`, no.

## 6. JOIN de tres tablas

Se encadenan las claves:

```sql
SELECT c.nombre, p.id AS pedido, l.importe
FROM clientes c
INNER JOIN pedidos p ON c.id = p.id_cliente
INNER JOIN lineas l ON p.id = l.id_pedido
ORDER BY c.nombre, p.id;
```

El orden lógico es: clientes → pedidos → líneas. Cada `JOIN` añade una tabla y su condición.

## 7. Errores frecuentes

### Olvidar el `ON`

```sql
-- MAL: producto cartesiano
SELECT c.nombre, p.importe
FROM clientes c
INNER JOIN pedidos p;
```

Cada cliente se combina con todos los pedidos. Si hay 3 clientes y 4 pedidos, salen 12 filas, casi todas falsas.

### Unir por la columna equivocada

```sql
-- MAL: pedidos.id no es la clave del cliente
ON c.id = p.id
```

### Columna ambigua

```sql
-- MAL: id existe en las dos tablas
SELECT id FROM clientes c INNER JOIN pedidos p ON c.id = p.id_cliente;

-- BIEN
SELECT c.id, p.id FROM clientes c INNER JOIN pedidos p ON c.id = p.id_cliente;
```

### Esperar que aparezcan los clientes sin pedidos

`INNER JOIN` no los devuelve. Para eso necesitas `LEFT JOIN`, que veremos más adelante.

### Pensar que `NULL` coincide con `NULL`

`NULL` no es igual a nada, ni siquiera a otro `NULL`. Una fila con clave `NULL` no cruza el puente.

## 8. Ejercicios guiados

Usa este esquema para los ejercicios:

```sql
CREATE TABLE clientes (
    id INTEGER PRIMARY KEY,
    nombre TEXT NOT NULL,
    ciudad TEXT
);

CREATE TABLE pedidos (
    id INTEGER PRIMARY KEY,
    id_cliente INTEGER,
    importe REAL,
    fecha TEXT
);

INSERT INTO clientes (id, nombre, ciudad) VALUES
    (1, 'Ana', 'Santa Cruz'),
    (2, 'Luis', 'La Laguna'),
    (3, 'Marta', 'Adeje'),
    (4, 'Pablo', 'Santa Cruz');

INSERT INTO pedidos (id, id_cliente, importe, fecha) VALUES
    (10, 1, 100.00, '2026-01-10'),
    (11, 1, 250.00, '2026-02-15'),
    (12, 3, 50.00, '2026-03-01'),
    (13, NULL, 75.00, '2026-03-05'),
    (14, 4, 300.00, '2026-04-01');
```

### Ejercicio 1

Muestra el nombre del cliente y el importe de todos los pedidos.

??? example "Solución"
    ```sql
    SELECT c.nombre, p.importe
    FROM clientes c
    INNER JOIN pedidos p ON c.id = p.id_cliente;
    ```

### Ejercicio 2

Muestra el nombre del cliente y la fecha de los pedidos de Santa Cruz.

??? example "Solución"
    ```sql
    SELECT c.nombre, p.fecha
    FROM clientes c
    INNER JOIN pedidos p ON c.id = p.id_cliente
    WHERE c.ciudad = 'Santa Cruz';
    ```

### Ejercicio 3

Muestra los pedidos de más de 100, con el nombre del cliente, ordenados de mayor a menor importe.

??? example "Solución"
    ```sql
    SELECT c.nombre, p.importe
    FROM clientes c
    INNER JOIN pedidos p ON c.id = p.id_cliente
    WHERE p.importe > 100
    ORDER BY p.importe DESC;
    ```

### Ejercicio 4

¿Cuántos pedidos tiene cada cliente? Muestra nombre y número de pedidos.

??? example "Solución"
    ```sql
    SELECT c.nombre, COUNT(*) AS num_pedidos
    FROM clientes c
    INNER JOIN pedidos p ON c.id = p.id_cliente
    GROUP BY c.id, c.nombre
    ORDER BY num_pedidos DESC;
    ```

### Ejercicio 5

Muestra el total gastado por cada cliente, solo para los que han gastado más de 150.

??? example "Solución"
    ```sql
    SELECT c.nombre, SUM(p.importe) AS total
    FROM clientes c
    INNER JOIN pedidos p ON c.id = p.id_cliente
    GROUP BY c.id, c.nombre
    HAVING SUM(p.importe) > 150
    ORDER BY total DESC;
    ```

### Ejercicio 6

¿Qué clientes no tienen pedidos? Piensa primero por qué `INNER JOIN` no sirve.

??? example "Solución"
    Con `INNER JOIN` no se puede: los clientes sin pedidos no aparecen. Habría que usar `LEFT JOIN`:
    ```sql
    SELECT c.nombre
    FROM clientes c
    LEFT JOIN pedidos p ON c.id = p.id_cliente
    WHERE p.id IS NULL;
    ```

### Ejercicio 7

Muestra el nombre del cliente y el importe de los pedidos, pero solo de los pedidos que tienen cliente válido. ¿Cambia algo respecto al ejercicio 1?

??? example "Solución"
    ```sql
    SELECT c.nombre, p.importe
    FROM clientes c
    INNER JOIN pedidos p ON c.id = p.id_cliente;
    ```
    El pedido 13 (`id_cliente NULL`) no aparece en ninguno de los dos casos: `INNER JOIN` ya lo descarta.

### Ejercicio 8

Une tres tablas: clientes, pedidos y líneas. Muestra nombre, pedido e importe de línea.

??? example "Solución"
    ```sql
    SELECT c.nombre, p.id AS pedido, l.importe
    FROM clientes c
    INNER JOIN pedidos p ON c.id = p.id_cliente
    INNER JOIN lineas l ON p.id = l.id_pedido
    ORDER BY c.nombre, p.id;
    ```

### Ejercicio 9

Explica por qué esta consulta devuelve un producto cartesiano:

```sql
SELECT c.nombre, p.importe
FROM clientes c
INNER JOIN pedidos p;
```

??? example "Solución"
    Porque falta la condición `ON`. SQLite combina cada fila de `clientes` con cada fila de `pedidos`. Con 4 clientes y 5 pedidos salen 20 filas, la mayoría sin relación real.

### Ejercicio 10

Corrige esta consulta:

```sql
SELECT id, nombre, importe
FROM clientes c
INNER JOIN pedidos p ON c.id = p.id;
```

??? example "Solución"
    Hay dos problemas: `id` es ambiguo y la condición une `c.id` con `p.id`, que no es la clave ajena. Lo correcto es:
    ```sql
    SELECT c.id, c.nombre, p.importe
    FROM clientes c
    INNER JOIN pedidos p ON c.id = p.id_cliente;
    ```

## 9. Checklist antes de ejecutar un JOIN

- [ ] ¿He identificado la clave primaria de cada tabla?
- [ ] ¿La condición `ON` une PK con FK?
- [ ] ¿He calificado las columnas que se llaman igual?
- [ ] ¿Sé qué filas no van a aparecer (sin pareja o con `NULL`)?
- [ ] ¿El filtro va en `WHERE` o en `ON`? ¿Cambia el resultado?
- [ ] ¿Necesito `GROUP BY` o `DISTINCT` para evitar duplicados?
- [ ] ¿He probado con datos que incluyan filas sin pareja?

## Siguiente paso

- [Prácticas guiadas](practicas-guiadas.md) para seguir entrenando.
- [Errores comunes](errores-comunes.md) para depurar consultas.
