---
icon: lucide/pencil
---

# UT9 · DML y transacciones

!!! abstract "Propuesta didáctica"
    **RA4** · Modifica la información almacenada en la base de datos utilizando asistentes, herramientas gráficas y el lenguaje de manipulación de datos. **9 h.**

    Criterios: RA4.a, RA4.b, RA4.c, RA4.d, RA4.e, RA4.f, RA4.g, RA4.h.

## 1. INSERT

```sql
INSERT INTO clientes (nombre, apellidos, email, perfil_riesgo, id_oficina, fecha_alta)
VALUES ('Nerea', 'Santos Río', 'nerea.santos@example.com', 'moderado', 1, '2025-04-01');
```

Inserción múltiple:

```sql
INSERT INTO productos (nombre, tipo, id_gestora, divisa, riesgo, comision, fecha_alta)
VALUES
  ('Fondo Asia', 'fondo_activo', 4, 'EUR', 6, 0.018, '2025-04-01'),
  ('ETF Europa', 'etf', 3, 'EUR', 4, 0.0015, '2025-04-01');
```

### INSERT ... SELECT

```sql
CREATE TABLE clientes_premium (
    id_cliente INTEGER PRIMARY KEY,
    nombre TEXT,
    patrimonio REAL
);

INSERT INTO clientes_premium (id_cliente, nombre, patrimonio)
SELECT c.id,
       c.nombre || ' ' || c.apellidos,
       SUM(cu.saldo)
FROM clientes c
JOIN cuentas cu ON cu.id_cliente = c.id
GROUP BY c.id, c.nombre, c.apellidos
HAVING SUM(cu.saldo) > 30000;
```

## 2. UPDATE y DELETE

```sql
UPDATE clientes
SET perfil_riesgo = 'agresivo'
WHERE id = 6;

UPDATE cuentas
SET saldo = saldo - 500
WHERE id = 1;

DELETE FROM watchlist
WHERE id_cliente = 12;
```

!!! warning "Sin WHERE"
    Un `UPDATE` o `DELETE` sin `WHERE` afecta a todas las filas. Antes de ejecutar, prueba el filtro con un `SELECT` y haz una copia.

```sql
-- Comprobar antes
SELECT * FROM operaciones WHERE estado = 'cancelada';

-- Borrar después
DELETE FROM operaciones WHERE estado = 'cancelada';
```

## 3. Guiones y transacciones

Un **guion** es un conjunto de sentencias que se ejecutan en orden. Una **transacción** agrupa operaciones que deben completarse todas o ninguna.

```sql
BEGIN;
UPDATE cuentas SET saldo = saldo - 1000 WHERE id = 1;
UPDATE cuentas SET saldo = saldo + 1000 WHERE id = 2;
COMMIT;
```

```sql
BEGIN;
UPDATE cuentas SET saldo = saldo - 1000 WHERE id = 1;
ROLLBACK;
```

### ACID

| Propiedad | Significado |
|---|---|
| Atomicidad | Todo o nada |
| Consistencia | De un estado válido a otro |
| Aislamiento | Las transacciones no ven estados intermedios |
| Durabilidad | Lo confirmado no se pierde |

### SAVEPOINT

```sql
BEGIN;
UPDATE cuentas SET saldo = saldo - 500 WHERE id = 1;
SAVEPOINT antes_de_ingreso;
UPDATE cuentas SET saldo = saldo + 500 WHERE id = 2;
ROLLBACK TO antes_de_ingreso;
COMMIT;
```

## 4. Concurrencia y bloqueos

| Problema | Descripción |
|---|---|
| Lectura sucia | Se lee un dato no confirmado |
| Lectura no repetible | Dos lecturas de la misma fila devuelven valores distintos |
| Lectura fantasma | Aparecen filas nuevas entre dos consultas |
| Actualización perdida | Dos transacciones sobrescriben el mismo dato |

Niveles de aislamiento (PostgreSQL):

| Nivel | Evita |
|---|---|
| `READ UNCOMMITTED` | Nada (en PostgreSQL se comporta como Read Committed) |
| `READ COMMITTED` | Lecturas sucias |
| `REPEATABLE READ` | Lecturas no repetibles |
| `SERIALIZABLE` | Fantasmas y anomalías de serialización |

### Bloqueos

```sql
-- PostgreSQL: bloquear la fila para actualizarla
BEGIN;
SELECT * FROM cuentas WHERE id = 1 FOR UPDATE;
UPDATE cuentas SET saldo = saldo - 500 WHERE id = 1;
COMMIT;
```

SQLite bloquea a nivel de base de datos: una escritura bloquea otras escrituras. PostgreSQL permite bloqueos de fila y de tabla. Los **deadlocks** ocurren cuando dos transacciones esperan recursos que la otra retiene; el SGBD detecta uno y lo aborta.

## 5. Integridad y consistencia

- Usa transacciones para operaciones que afectan a varias tablas.
- Valida las reglas de negocio antes de confirmar.
- Comprueba `FOREIGN KEY` y `CHECK`.
- Evita actualizaciones masivas sin copia.
- Audita cambios sensibles con triggers.

## Laboratorio · Movimientos y saldo

<div class="sql-lab">
<script type="application/json">
{
  "title": "Comprobar saldo después de una operación",
  "prompt": "Muestra el saldo actual de la cuenta 1 y de la cuenta 2. Después, en la consola SQLite, practica una transferencia con BEGIN/COMMIT.",
  "solution": "SELECT id, iban, saldo FROM cuentas WHERE id IN (1, 2) ORDER BY id",
  "ordered": true,
  "hint": "La consulta solo lee; las transacciones se practican en la consola o en PostgreSQL."
}
</script>
</div>

## Actividades

### Práctica guiada · Compra de un ETF

1. Inserta una operación de compra de 10 participaciones del producto 6 en la cuenta 2 a 101,20 €.
2. Actualiza la posición de la cuenta 2 para el producto 6.
3. Registra una comisión de 2,50 €.
4. Ejecuta todo en una transacción.
5. Si la posición queda negativa, haz `ROLLBACK`.

??? success "Solución orientativa"
    ```sql
    BEGIN;
    INSERT INTO operaciones (id_cuenta, id_producto, tipo, cantidad, precio, comision, fecha, estado)
    VALUES (2, 6, 'compra', 10, 101.20, 2.50, '2025-04-01', 'ejecutada');

    UPDATE posiciones
    SET cantidad = cantidad + 10,
        precio_medio = ((cantidad * precio_medio) + (10 * 101.20)) / (cantidad + 10),
        fecha_actualizacion = '2025-04-01'
    WHERE id_cuenta = 2 AND id_producto = 6;

    COMMIT;
    ```

### Reto · Transferencia segura

Diseña un guion que transfiera 1.000 € de la cuenta 1 a la cuenta 2 solo si la cuenta de origen tiene saldo suficiente. Debe usar una transacción y comprobar el saldo antes de actualizar.

## Autoevaluación

<div class="quiz">
<script type="application/json">
{
  "title": "UT9 · DML y transacciones",
  "questions": [
    {"q": "¿Qué sentencia modifica filas existentes?", "options": ["UPDATE", "INSERT", "DELETE", "CREATE"], "answer": 0, "explain": "UPDATE cambia valores."},
    {"q": "¿Qué hace ROLLBACK?", "options": ["Deshace los cambios de la transacción", "Confirma los cambios", "Crea un savepoint", "Borra la tabla"], "answer": 0, "explain": "ROLLBACK vuelve al estado anterior."},
    {"q": "¿Qué propiedad ACID garantiza todo o nada?", "options": ["Atomicidad", "Consistencia", "Aislamiento", "Durabilidad"], "answer": 0, "explain": "Atomicidad agrupa las operaciones."},
    {"q": "¿Qué problema evita REPEATABLE READ?", "options": ["Lecturas no repetibles", "Lecturas sucias", "Deadlocks", "Borrados en cascada"], "answer": 0, "explain": "Mantiene estable la lectura."},
    {"q": "¿Qué comando confirma una transacción?", "options": ["COMMIT", "ROLLBACK", "BEGIN", "SAVEPOINT"], "answer": 0, "explain": "COMMIT guarda los cambios."},
    {"q": "¿Qué hace INSERT INTO ... SELECT?", "options": ["Inserta el resultado de una consulta", "Crea una vista", "Borra filas", "Actualiza una tabla"], "answer": 0, "explain": "Es útil para tablas de resumen."}
  ]
}
</script>
</div>

## Resumen

- `INSERT`, `UPDATE` y `DELETE` modifican datos.
- `INSERT ... SELECT` copia resultados de consultas.
- Las transacciones agrupan operaciones y permiten `COMMIT`, `ROLLBACK` y `SAVEPOINT`.
- ACID garantiza atomicidad, consistencia, aislamiento y durabilidad.
- La concurrencia exige aislamiento y bloqueos.
- SQLite bloquea a nivel de base; PostgreSQL permite bloqueos de fila.
