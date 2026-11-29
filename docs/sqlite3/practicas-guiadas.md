---
icon: lucide/dumbbell
---

# Prácticas guiadas de SQLite

Estas prácticas acompañan a los apuntes y al juego **SQL Quest** del aula virtual. Cada ejercicio indica el resultado de aprendizaje (RA) y el criterio de evaluación (CE) que trabaja. La solución está plegada: intenta primero, ejecuta y comprueba el resultado.

!!! tip "Cómo practicar"
    1. Crea una base de datos `practicas.db`.
    2. Ejecuta el script de esquema.
    3. Escribe tu consulta y ejecútala.
    4. Compara con el resultado esperado.
    5. Solo después, abre la solución.

## Esquema común

```sql
CREATE TABLE clientes (
    id INTEGER PRIMARY KEY,
    nombre TEXT NOT NULL,
    ciudad TEXT,
    edad INTEGER,
    activo INTEGER DEFAULT 1
);

CREATE TABLE productos (
    id INTEGER PRIMARY KEY,
    nombre TEXT NOT NULL,
    precio REAL NOT NULL,
    stock INTEGER DEFAULT 0
);

CREATE TABLE pedidos (
    id INTEGER PRIMARY KEY,
    id_cliente INTEGER,
    fecha TEXT,
    FOREIGN KEY (id_cliente) REFERENCES clientes(id)
);

CREATE TABLE lineas (
    id INTEGER PRIMARY KEY,
    id_pedido INTEGER NOT NULL,
    id_producto INTEGER NOT NULL,
    cantidad INTEGER NOT NULL,
    FOREIGN KEY (id_pedido) REFERENCES pedidos(id),
    FOREIGN KEY (id_producto) REFERENCES productos(id)
);

INSERT INTO clientes (id, nombre, ciudad, edad, activo) VALUES
    (1, 'Ana', 'Santa Cruz', 34, 1),
    (2, 'Luis', 'La Laguna', 28, 1),
    (3, 'Marta', 'Adeje', 41, 1),
    (4, 'Pablo', 'Santa Cruz', 19, 1),
    (5, 'Elena', 'La Orotava', 52, 0);

INSERT INTO productos (id, nombre, precio, stock) VALUES
    (1, 'Teclado', 29.99, 12),
    (2, 'Ratón', 15.50, 30),
    (3, 'Monitor', 199.99, 4),
    (4, 'Altavoces', 45.00, 0),
    (5, 'Webcam', 59.90, 8);

INSERT INTO pedidos (id, id_cliente, fecha) VALUES
    (10, 1, '2026-01-10'),
    (11, 1, '2026-02-15'),
    (12, 3, '2026-03-01'),
    (13, 4, '2026-03-05'),
    (14, NULL, '2026-03-06');

INSERT INTO lineas (id, id_pedido, id_producto, cantidad) VALUES
    (100, 10, 1, 2),
    (101, 10, 2, 1),
    (102, 11, 3, 1),
    (103, 12, 1, 3),
    (104, 13, 5, 2);
```

---

## Bloque 2 · Diseño y creación

### Práctica 1 · Crear una tabla

**RA2.b, c, d** · Crea una tabla `categorias` con:

- `id` entero, clave primaria;
- `nombre` texto obligatorio y único;
- `descripcion` texto;
- `activa` entero con valor por defecto 1.

??? example "Solución"
    ```sql
    CREATE TABLE categorias (
        id INTEGER PRIMARY KEY,
        nombre TEXT NOT NULL UNIQUE,
        descripcion TEXT,
        activa INTEGER DEFAULT 1
    );
    ```

### Práctica 2 · Restricciones

**RA2.e** · Crea una tabla `resenas` con `id`, `id_producto`, `puntuacion` y `comentario`. La puntuación debe estar entre 1 y 5. El producto debe existir en `productos`.

??? example "Solución"
    ```sql
    CREATE TABLE resenas (
        id INTEGER PRIMARY KEY,
        id_producto INTEGER NOT NULL,
        puntuacion INTEGER NOT NULL CHECK (puntuacion BETWEEN 1 AND 5),
        comentario TEXT,
        FOREIGN KEY (id_producto) REFERENCES productos(id)
    );
    ```

### Práctica 3 · Alterar una tabla

**RA2.b, h** · Añade a `clientes` una columna `telefono` de tipo TEXT. Después, renómbrala a `movil`.

??? example "Solución"
    ```sql
    ALTER TABLE clientes ADD COLUMN telefono TEXT;
    ALTER TABLE clientes RENAME COLUMN telefono TO movil;
    ```

### Práctica 4 · Consultar el esquema

**RA2.a, h** · Muestra las columnas, tipos y restricciones de `pedidos`.

??? example "Solución"
    ```sql
    PRAGMA table_info(pedidos);
    ```

    También puedes usar `.schema pedidos` en la consola.

---

## Bloque 4 · Consultas

### Práctica 5 · Proyección y filtro

**RA3.b** · Muestra nombre y precio de los productos que cuestan más de 30.

??? example "Solución"
    ```sql
    SELECT nombre, precio
    FROM productos
    WHERE precio > 30;
    ```

### Práctica 6 · LIKE

**RA3.b** · Muestra los productos cuyo nombre contiene la letra «o».

??? example "Solución"
    ```sql
    SELECT nombre
    FROM productos
    WHERE nombre LIKE '%o%';
    ```

    Cuidado: `LIKE` no normaliza acentos; «Ratón» no coincide con `'%o%'` porque la «ó» es otro carácter.

### Práctica 7 · NULL

**RA3.b** · ¿Qué pedidos no tienen cliente?

??? example "Solución"
    ```sql
    SELECT *
    FROM pedidos
    WHERE id_cliente IS NULL;
    ```

### Práctica 8 · BETWEEN

**RA3.b** · Muestra los productos con precio entre 15 y 60, ambos incluidos.

??? example "Solución"
    ```sql
    SELECT nombre, precio
    FROM productos
    WHERE precio BETWEEN 15 AND 60;
    ```

### Práctica 9 · ORDER BY y LIMIT

**RA3.b** · Muestra los 3 productos más caros.

??? example "Solución"
    ```sql
    SELECT nombre, precio
    FROM productos
    ORDER BY precio DESC
    LIMIT 3;
    ```

### Práctica 10 · Paginación

**RA3.b** · Muestra la segunda página de productos, 2 por página, ordenados por id.

??? example "Solución"
    ```sql
    SELECT id, nombre, precio
    FROM productos
    ORDER BY id
    LIMIT 2 OFFSET 2;
    ```

### Práctica 11 · COUNT y AVG

**RA3.e** · ¿Cuántos productos hay y cuál es el precio medio?

??? example "Solución"
    ```sql
    SELECT COUNT(*) AS total_productos,
           ROUND(AVG(precio), 2) AS precio_medio
    FROM productos;
    ```

### Práctica 12 · GROUP BY

**RA3.e** · Muestra cuántos clientes hay por ciudad.

??? example "Solución"
    ```sql
    SELECT ciudad, COUNT(*) AS num_clientes
    FROM clientes
    GROUP BY ciudad
    ORDER BY num_clientes DESC;
    ```

### Práctica 13 · HAVING

**RA3.e** · Muestra las ciudades con más de un cliente.

??? example "Solución"
    ```sql
    SELECT ciudad, COUNT(*) AS num_clientes
    FROM clientes
    GROUP BY ciudad
    HAVING COUNT(*) > 1;
    ```

### Práctica 14 · WHERE vs HAVING

**RA3.e** · Muestra las ciudades con más de un cliente activo.

??? example "Solución"
    ```sql
    SELECT ciudad, COUNT(*) AS num_clientes
    FROM clientes
    WHERE activo = 1
    GROUP BY ciudad
    HAVING COUNT(*) > 1;
    ```

    `WHERE activo = 1` filtra filas antes de agrupar; `HAVING COUNT(*) > 1` filtra grupos después.

### Práctica 15 · INNER JOIN

**RA3.c** · Muestra el nombre del cliente y la fecha de sus pedidos.

??? example "Solución"
    ```sql
    SELECT c.nombre, p.fecha
    FROM clientes c
    INNER JOIN pedidos p ON c.id = p.id_cliente
    ORDER BY c.nombre, p.fecha;
    ```

### Práctica 16 · JOIN con filtro

**RA3.c** · Muestra los pedidos de clientes de Santa Cruz, con nombre e importe total del pedido.

??? example "Solución"
    ```sql
    SELECT c.nombre, p.id, SUM(l.cantidad * pr.precio) AS total
    FROM clientes c
    INNER JOIN pedidos p ON c.id = p.id_cliente
    INNER JOIN lineas l ON p.id = l.id_pedido
    INNER JOIN productos pr ON l.id_producto = pr.id
    WHERE c.ciudad = 'Santa Cruz'
    GROUP BY p.id, c.nombre
    ORDER BY total DESC;
    ```

### Práctica 17 · JOIN y agregados

**RA3.c, e** · Muestra el total gastado por cada cliente, de mayor a menor.

??? example "Solución"
    ```sql
    SELECT c.nombre, SUM(l.cantidad * pr.precio) AS total
    FROM clientes c
    INNER JOIN pedidos p ON c.id = p.id_cliente
    INNER JOIN lineas l ON p.id = l.id_pedido
    INNER JOIN productos pr ON l.id_producto = pr.id
    GROUP BY c.id, c.nombre
    ORDER BY total DESC;
    ```

### Práctica 18 · Clientes sin pedidos

**RA3.c, d** · ¿Qué clientes no tienen pedidos? Explica por qué `INNER JOIN` no basta.

??? example "Solución"
    ```sql
    SELECT c.nombre
    FROM clientes c
    LEFT JOIN pedidos p ON c.id = p.id_cliente
    WHERE p.id IS NULL;
    ```
    `INNER JOIN` descarta los clientes sin pedidos; para conservarlos hace falta `LEFT JOIN`.

---

## Bloque 5 · Manipulación

### Práctica 19 · INSERT, UPDATE, DELETE

**RA4.a, b** · Inserta un cliente nuevo, actualiza su ciudad y después bórralo.

??? example "Solución"
    ```sql
    INSERT INTO clientes (id, nombre, ciudad, edad)
    VALUES (6, 'Sofía', 'Adeje', 30);

    UPDATE clientes
    SET ciudad = 'Santa Cruz'
    WHERE id = 6;

    DELETE FROM clientes
    WHERE id = 6;
    ```

### Práctica 20 · Transacción

**RA4.e, f** · Haz un cambio de precio dentro de una transacción y deshazlo. Comprueba que el precio vuelve al valor anterior.

??? example "Solución"
    ```sql
    BEGIN;
    UPDATE productos SET precio = 999 WHERE id = 1;
    SELECT precio FROM productos WHERE id = 1;
    ROLLBACK;
    SELECT precio FROM productos WHERE id = 1;
    ```

    Después de `ROLLBACK`, el precio vuelve a 29.99.

---

## Reto final

**RA3.b, c, e; RA4.b** · Escribe un script `reto.sql` que:

1. cree una tabla `resumen_clientes(id_cliente, nombre, total_pedidos, total_gastado)`;
2. inserte el resumen de cada cliente que tenga pedidos;
3. muestre los clientes con total gastado superior a 100, ordenados de mayor a menor.

??? example "Solución"
    ```sql
    CREATE TABLE resumen_clientes (
        id_cliente INTEGER PRIMARY KEY,
        nombre TEXT NOT NULL,
        total_pedidos INTEGER NOT NULL,
        total_gastado REAL NOT NULL
    );

    INSERT INTO resumen_clientes (id_cliente, nombre, total_pedidos, total_gastado)
    SELECT c.id, c.nombre, COUNT(DISTINCT p.id), SUM(l.cantidad * pr.precio)
    FROM clientes c
    INNER JOIN pedidos p ON c.id = p.id_cliente
    INNER JOIN lineas l ON p.id = l.id_pedido
    INNER JOIN productos pr ON l.id_producto = pr.id
    GROUP BY c.id, c.nombre;

    SELECT nombre, total_gastado
    FROM resumen_clientes
    WHERE total_gastado > 100
    ORDER BY total_gastado DESC;
    ```
