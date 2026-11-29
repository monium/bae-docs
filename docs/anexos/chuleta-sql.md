---
icon: lucide/notebook
---

# Chuleta SQL

## Consultas

```sql
SELECT DISTINCT columna, otra
FROM tabla
WHERE condicion
ORDER BY columna DESC
LIMIT 10 OFFSET 0;
```

## Operadores

```sql
=  <>  >  <  >=  <=
BETWEEN a AND b
IN (v1, v2)
LIKE 'A%' / LIKE '_a%'
IS NULL / IS NOT NULL
AND / OR / NOT
```

## Joins

```sql
-- Interno
SELECT * FROM a JOIN b ON a.id = b.id_a;

-- Externo izquierdo
SELECT * FROM a LEFT JOIN b ON a.id = b.id_a;

-- Externo derecho
SELECT * FROM a RIGHT JOIN b ON a.id = b.id_a;

-- Completo
SELECT * FROM a FULL OUTER JOIN b ON a.id = b.id_a;

-- Producto cartesiano
SELECT * FROM a CROSS JOIN b;
```

## Agregación

```sql
SELECT columna, COUNT(*) AS n, SUM(x) AS total, AVG(x) AS media
FROM tabla
WHERE condicion
GROUP BY columna
HAVING COUNT(*) > 1
ORDER BY total DESC;
```

## Subconsultas y CTE

```sql
SELECT * FROM tabla
WHERE id IN (SELECT id FROM otra WHERE activo = 1);

WITH resumen AS (
  SELECT id_cliente, SUM(saldo) AS total
  FROM cuentas
  GROUP BY id_cliente
)
SELECT * FROM resumen WHERE total > 1000;
```

## DML

```sql
INSERT INTO tabla (a, b) VALUES (1, 'x');
UPDATE tabla SET b = 'y' WHERE a = 1;
DELETE FROM tabla WHERE a = 1;
```

## Transacciones

```sql
BEGIN;
UPDATE cuentas SET saldo = saldo - 100 WHERE id = 1;
UPDATE cuentas SET saldo = saldo + 100 WHERE id = 2;
COMMIT;
-- ROLLBACK;
-- SAVEPOINT punto;
-- ROLLBACK TO punto;
```

## DDL

```sql
CREATE TABLE t (
  id INTEGER PRIMARY KEY,
  nombre TEXT NOT NULL,
  email TEXT UNIQUE,
  saldo NUMERIC DEFAULT 0 CHECK (saldo >= 0),
  id_otra INTEGER REFERENCES otra(id) ON DELETE CASCADE
);

CREATE INDEX idx_t_nombre ON t(nombre);
CREATE VIEW v_t AS SELECT id, nombre FROM t;
```

## Ventanas

```sql
ROW_NUMBER() OVER (PARTITION BY tipo ORDER BY fecha)
RANK() OVER (ORDER BY total DESC)
SUM(x) OVER (ORDER BY fecha ROWS BETWEEN 2 PRECEDING AND CURRENT ROW)
```
