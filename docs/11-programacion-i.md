---
icon: lucide/code
---

# UT11 · Programación SQL I

!!! abstract "Propuesta didáctica"
    **RA5** · Desarrolla procedimientos almacenados evaluando y utilizando las sentencias del lenguaje incorporado en el SGBD. **8 h.**

    Criterios: RA5.a, RA5.b, RA5.c, RA5.d, RA5.e, RA5.f, RA5.g, RA5.j.

## 1. Automatizar tareas

Formas de automatizar:

- **Scripts** ejecutados por `psql`, `sqlite3`, cron o CI.
- **Funciones** que devuelven un valor.
- **Procedimientos** que ejecutan acciones y pueden gestionar transacciones.
- **Triggers** que reaccionan a cambios.
- **Eventos** o planificadores que ejecutan tareas periódicas.
- **Aplicación** que orquesta varias llamadas.

SQLite no tiene procedimientos almacenados. Permite triggers y scripts. PostgreSQL incorpora **PL/pgSQL**.

## 2. Bloque PL/pgSQL

```sql
DO $$
DECLARE
    total_clientes integer;
BEGIN
    SELECT COUNT(*) INTO total_clientes FROM clientes;
    RAISE NOTICE 'Clientes: %', total_clientes;
END $$;
```

| Parte | Función |
|---|---|
| `DECLARE` | Variables y cursores |
| `BEGIN ... END` | Cuerpo |
| `RAISE NOTICE` | Mensaje |
| `EXCEPTION` | Manejo de errores |

## 3. Variables

```sql
DO $$
DECLARE
    v_saldo numeric := 0;
    v_nombre text;
BEGIN
    SELECT saldo INTO v_saldo FROM cuentas WHERE id = 1;
    SELECT nombre INTO v_nombre FROM clientes WHERE id = 1;
    RAISE NOTICE 'Cliente % tiene % €', v_nombre, v_saldo;
END $$;
```

Variables especiales: `FOUND`, `ROW_COUNT`, `SQLSTATE`, `SQLERRM`.

## 4. Procedimientos

```sql
CREATE OR REPLACE PROCEDURE abrir_cuenta(
    p_id_cliente integer,
    p_tipo text,
    p_divisa text DEFAULT 'EUR'
)
LANGUAGE plpgsql
AS $$
DECLARE
    v_iban text;
BEGIN
    IF NOT EXISTS (SELECT 1 FROM clientes WHERE id = p_id_cliente) THEN
        RAISE EXCEPTION 'El cliente % no existe', p_id_cliente;
    END IF;

    v_iban := 'ES91' || lpad((random() * 100000000000000000)::bigint::text, 18, '0');

    INSERT INTO cuentas (id_cliente, iban, tipo, saldo, divisa, fecha_apertura, estado)
    VALUES (p_id_cliente, v_iban, p_tipo, 0, p_divisa, CURRENT_DATE, 'activa');

    RAISE NOTICE 'Cuenta % creada', v_iban;
END;
$$;
```

```sql
CALL abrir_cuenta(1, 'ahorro');
```

## 5. Funciones

```sql
CREATE OR REPLACE FUNCTION valorar_cartera(p_id_cliente integer)
RETURNS numeric
LANGUAGE sql
STABLE
AS $$
    SELECT COALESCE(SUM(pos.cantidad * pos.precio_medio), 0)
    FROM cuentas cu
    JOIN posiciones pos ON pos.id_cuenta = cu.id
    WHERE cu.id_cliente = p_id_cliente;
$$;
```

```sql
SELECT valorar_cartera(1);
```

!!! note "Procedimiento vs función"
    Un procedimiento se invoca con `CALL` y puede gestionar transacciones. Una función se usa en una expresión (`SELECT`) y debe ser determinista o estable si se declara así.

## 6. Estructuras de control

```sql
DO $$
DECLARE
    v_perfil text;
BEGIN
    SELECT perfil_riesgo INTO v_perfil FROM clientes WHERE id = 3;

    IF v_perfil = 'agresivo' THEN
        RAISE NOTICE 'Puede contratar cripto';
    ELSIF v_perfil = 'moderado' THEN
        RAISE NOTICE 'Cripto con límite';
    ELSE
        RAISE NOTICE 'Sin cripto';
    END IF;
END $$;
```

```sql
DO $$
DECLARE
    i integer := 1;
BEGIN
    WHILE i <= 5 LOOP
        RAISE NOTICE 'Iteración %', i;
        i := i + 1;
    END LOOP;
END $$;
```

| Estructura | Uso |
|---|---|
| `IF / ELSIF / ELSE` | Decisión |
| `CASE` | Decisión múltiple |
| `LOOP` | Bucle infinito con `EXIT` |
| `WHILE` | Mientras se cumpla |
| `FOR` | Rango o consulta |
| `FOREACH` | Arrays |

## 7. Funciones del sistema

```sql
SELECT now(), current_date, current_user;
SELECT round(123.456, 2), coalesce(NULL, 'valor');
SELECT string_agg(nombre, ', ') FROM productos;
SELECT date_trunc('month', fecha) AS mes, COUNT(*) FROM operaciones GROUP BY 1;
```

## Actividades

### Práctica guiada · Procedimientos de InverBank

1. `abrir_cuenta(id_cliente, tipo, divisa)`.
2. `registrar_operacion(id_cuenta, id_producto, tipo, cantidad, precio)`.
3. `valorar_cartera(id_cliente)`.
4. `calcular_rentabilidad(id_cuenta, fecha_inicio, fecha_fin)`.
5. `resumen_socio(id_cliente)` que devuelva una tabla.

??? success "Orientación"
    Usa `CREATE OR REPLACE PROCEDURE`, `CREATE OR REPLACE FUNCTION`, `RAISE EXCEPTION`, `INTO`, `IF` y `SELECT ... FROM`. Para devolver tablas, `RETURNS TABLE (...)`.

### Reto · Validar el perfil

Crea una función `puede_contratar(id_cliente, id_producto)` que devuelva `true` si el perfil del cliente permite el riesgo del producto y `false` en caso contrario. Regla: conservador ≤ 3, moderado ≤ 5, agresivo ≤ 7.

## Autoevaluación

<div class="quiz">
<script type="application/json">
{
  "title": "UT11 · Programación I",
  "questions": [
    {"q": "¿Qué lenguaje procedural usa PostgreSQL?", "options": ["PL/pgSQL", "PL/SQL", "T-SQL", "SQLite"], "answer": 0, "explain": "PL/pgSQL es el lenguaje de PostgreSQL."},
    {"q": "¿Qué sentencia invoca un procedimiento?", "options": ["CALL", "SELECT", "EXECUTE", "RUN"], "answer": 0, "explain": "CALL ejecuta procedimientos."},
    {"q": "¿Qué devuelve una función?", "options": ["Un valor o una tabla", "Nada", "Solo un mensaje", "Un trigger"], "answer": 0, "explain": "Las funciones se usan en expresiones."},
    {"q": "¿Qué estructura repite mientras se cumpla una condición?", "options": ["WHILE", "IF", "CASE", "RETURN"], "answer": 0, "explain": "WHILE repite mientras sea verdadero."},
    {"q": "¿Qué comando lanza un error personalizado?", "options": ["RAISE EXCEPTION", "PRINT", "THROW", "ERROR"], "answer": 0, "explain": "RAISE EXCEPTION lanza un error."},
    {"q": "¿Qué variable indica si la última consulta devolvió filas?", "options": ["FOUND", "ROWCOUNT", "SQLERRM", "NEW"], "answer": 0, "explain": "FOUND es verdadero si hubo filas."}
  ]
}
</script>
</div>

## Resumen

- La automatización puede ser scripts, funciones, procedimientos, triggers o eventos.
- PL/pgSQL permite variables, control de flujo y excepciones.
- Los procedimientos se llaman con `CALL`; las funciones se usan en `SELECT`.
- `RAISE` informa o lanza errores.
- PostgreSQL ofrece funciones de fecha, texto y agregación muy potentes.
