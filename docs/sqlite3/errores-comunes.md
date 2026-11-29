---
icon: lucide/bug
---

# Errores comunes en SQLite

Esta página recoge los errores que más aparecen cuando se empieza con SQL. Léela antes de preguntar: muchas veces el mensaje de SQLite ya dice qué pasa.

## 1. `no such table`

```text
Error: no such table: clientes
```

**Causa:** la tabla no existe en esa base de datos, o estás conectado a otro archivo `.db`.

**Solución:**

```text
.tables
.schema clientes
.databases
```

Comprueba que abriste el archivo correcto y que ejecutaste el `CREATE TABLE`.

## 2. `no such column`

```text
Error: no such column: nombre_completo
```

**Causa:** la columna no existe o está mal escrita. Puede que la hayas renombrado con `ALTER TABLE`.

**Solución:**

```sql
PRAGMA table_info(clientes);
```

## 3. `near "...": syntax error`

**Causa:** falta una coma, una comilla, un paréntesis o una palabra clave.

**Solución:** revisa la línea que indica el error. En SQLite, los textos van entre comillas simples: `'Ana'`, no `"Ana"` (aunque SQLite acepta comillas dobles para identificadores, no es recomendable para textos).

## 4. `UNIQUE constraint failed`

```text
Error: UNIQUE constraint failed: clientes.email
```

**Causa:** intentas insertar un valor que ya existe en una columna `UNIQUE` o en la clave primaria.

**Solución:** usa otro valor o comprueba antes:

```sql
SELECT * FROM clientes WHERE email = 'ana@example.com';
```

## 5. `NOT NULL constraint failed`

**Causa:** intentas insertar `NULL` en una columna `NOT NULL`.

**Solución:** proporciona un valor o define un `DEFAULT`:

```sql
CREATE TABLE clientes (
    id INTEGER PRIMARY KEY,
    nombre TEXT NOT NULL,
    activo INTEGER NOT NULL DEFAULT 1
);
```

## 6. `FOREIGN KEY constraint failed`

**Causa:** intentas insertar una clave ajena que no existe en la tabla padre, o borrar una fila padre que todavía tiene hijos.

**Solución:** inserta primero el padre o usa una política `ON DELETE` adecuada. Comprueba:

```sql
PRAGMA foreign_keys = ON;
SELECT * FROM clientes WHERE id = 99;
```

## 7. `CHECK constraint failed`

**Causa:** el valor no cumple la condición `CHECK`.

**Solución:** revisa la regla:

```sql
CREATE TABLE productos (
    id INTEGER PRIMARY KEY,
    precio REAL CHECK (precio >= 0)
);
```

## 8. `ambiguous column name`

```text
Error: ambiguous column name: id
```

**Causa:** las dos tablas del `JOIN` tienen una columna `id` y no la has calificado.

**Solución:**

```sql
SELECT c.id, c.nombre, p.id AS id_pedido
FROM clientes c
INNER JOIN pedidos p ON c.id = p.id_cliente;
```

## 9. Producto cartesiano

```sql
-- MAL: falta ON
SELECT c.nombre, p.importe
FROM clientes c
INNER JOIN pedidos p;
```

**Resultado:** cada cliente con cada pedido, aunque no tengan relación.

**Solución:** añade la condición `ON` con la clave correcta:

```sql
SELECT c.nombre, p.importe
FROM clientes c
INNER JOIN pedidos p ON c.id = p.id_cliente;
```

## 10. `NULL` no se compara con `=`

```sql
-- MAL: no devuelve las filas con NULL
SELECT * FROM pedidos WHERE id_cliente = NULL;
```

**Solución:**

```sql
SELECT * FROM pedidos WHERE id_cliente IS NULL;
SELECT * FROM pedidos WHERE id_cliente IS NOT NULL;
```

## 11. `WHERE` y `HAVING`

```sql
-- MAL: WHERE no puede filtrar por un agregado
SELECT ciudad, COUNT(*) FROM clientes WHERE COUNT(*) > 2 GROUP BY ciudad;
```

**Solución:**

```sql
SELECT ciudad, COUNT(*)
FROM clientes
GROUP BY ciudad
HAVING COUNT(*) > 2;
```

## 12. `GROUP BY` incompleto

```sql
-- MAL: nombre no está agrupado ni agregado
SELECT ciudad, nombre, COUNT(*)
FROM clientes
GROUP BY ciudad;
```

**Solución:** agrupa por todas las columnas que no son agregados:

```sql
SELECT ciudad, nombre, COUNT(*)
FROM clientes
GROUP BY ciudad, nombre;
```

## 13. `ORDER BY` sin `LIMIT` no pagina

```sql
-- Devuelve todas las filas, no solo 10
SELECT * FROM productos ORDER BY precio DESC;
```

**Solución:**

```sql
SELECT * FROM productos ORDER BY precio DESC LIMIT 10;
```

## 14. `LIMIT` sin `ORDER BY`

```sql
-- No garantiza cuáles son los 3 más caros
SELECT * FROM productos LIMIT 3;
```

**Solución:**

```sql
SELECT * FROM productos ORDER BY precio DESC LIMIT 3;
```

## 15. `UPDATE` o `DELETE` sin `WHERE`

```sql
-- Modifica TODAS las filas
UPDATE productos SET precio = 0;
DELETE FROM productos;
```

**Solución:** comprueba primero con `SELECT` y haz una copia:

```sql
SELECT * FROM productos WHERE id = 1;
UPDATE productos SET precio = 0 WHERE id = 1;
```

```text
.backup productos_antes.db
```

## 16. `DROP TABLE` no es `DELETE`

- `DELETE FROM productos;` borra las filas, pero mantiene la tabla.
- `DROP TABLE productos;` borra la tabla y su estructura.

## 17. `LIKE` y los acentos

```sql
SELECT * FROM productos WHERE nombre LIKE '%o%';
```

No encuentra «Ratón» porque la «ó» no es la «o». SQLite no normaliza acentos.

**Solución:** busca el carácter exacto o usa una collation/normalización si la necesitas.

## 18. Comillas dobles y simples

```sql
-- Los textos van entre comillas simples
SELECT * FROM clientes WHERE nombre = 'Ana';
```

Las comillas dobles se usan para identificadores (`"nombre"`), no para textos.

## 19. El punto y coma

En la consola interactiva, cada sentencia SQL termina en `;`. Los comandos con punto (`.tables`, `.schema`) **no** llevan `;`.

## 20. `ROLLBACK` sin `BEGIN`

```sql
UPDATE productos SET precio = 0;
ROLLBACK;
```

Sin `BEGIN`, el `UPDATE` se guarda en autocommit y el `ROLLBACK` no lo deshace.

**Solución:**

```sql
BEGIN;
UPDATE productos SET precio = 0;
ROLLBACK;
```

## Chuleta de diagnóstico

| Mensaje | Suele significar |
|---|---|
| `no such table` | Tabla inexistente o base de datos equivocada |
| `no such column` | Columna inexistente o mal escrita |
| `syntax error` | Coma, comilla o palabra clave incorrecta |
| `UNIQUE constraint failed` | Valor repetido |
| `NOT NULL constraint failed` | Falta un valor obligatorio |
| `FOREIGN KEY constraint failed` | Referencia a una fila que no existe |
| `CHECK constraint failed` | Valor fuera de la regla |
| `ambiguous column name` | Columna repetida sin calificar |

Si el error no está aquí, ejecuta `.schema` de la tabla implicada y revisa la sentencia línea por línea.
