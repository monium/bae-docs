---
icon: lucide/table
---

# UT3 · Modelo relacional y normalización

!!! abstract "Propuesta didáctica"
    **RA6** · Diseña modelos relacionales normalizados interpretando diagramas entidad/relación. **10 h.**

    Criterios: RA6.b, RA6.c, RA6.d, RA6.e, RA6.f, RA6.g.

## 1. El modelo relacional

Una **relación** es una tabla con filas y columnas. Cada fila es una **tupla**; cada columna, un **atributo**. El **grado** es el número de columnas y la **cardinalidad**, el número de filas.

| Término formal | Término habitual |
|---|---|
| Relación | Tabla |
| Tupla | Fila o registro |
| Atributo | Columna o campo |
| Dominio | Conjunto de valores válidos |
| Grado | Número de columnas |
| Cardinalidad | Número de filas |

El orden de filas y columnas no importa. No puede haber dos tuplas idénticas y cada celda debe ser atómica.

## 2. Claves

- **Superclave**: conjunto de atributos que identifica una fila.
- **Clave candidata**: superclave mínima.
- **Clave primaria (PK)**: clave candidata elegida.
- **Clave alternativa (AK)**: clave candidata no elegida.
- **Clave subrogada**: identificador artificial, normalmente `id`.
- **Clave ajena (FK)**: atributo que referencia la PK de otra tabla.

```text
CLIENTE (id, email, nombre, perfil_riesgo)
· PK: (id)
· AK: (email)
```

Un campo puede ser PK y FK a la vez, como `fondos.id_producto`, que referencia `productos.id`.

## 3. Integridad

### Integridad de entidad

La PK no puede ser `NULL` ni repetirse.

### Integridad referencial

Toda FK debe cumplir una de estas dos condiciones:

1. Coincide con un valor existente de la PK referenciada.
2. Es `NULL`.

Al borrar o actualizar la fila referenciada se puede:

- **Rechazar** (`RESTRICT` / `NO ACTION`).
- **Propagar** (`CASCADE`).
- **Anular** (`SET NULL`).
- **Poner un valor por defecto** (`SET DEFAULT`).

### El valor NULL

`NULL` no es `0` ni `''`: es ausencia de información. Se comprueba con `IS NULL` e `IS NOT NULL`. Cualquier operación aritmética con `NULL` devuelve `NULL`, y las comparaciones con `=` no devuelven verdadero.

```sql
-- Correcto
SELECT * FROM clientes WHERE telefono IS NULL;

-- Incorrecto: no devuelve los NULL
SELECT * FROM clientes WHERE telefono = NULL;
```

## 4. Normalización

Normalizar es separar hechos en tablas simples para evitar redundancia y anomalías.

### Anomalías

- **Inserción**: no se puede añadir un dato sin repetir otros.
- **Actualización**: un cambio hay que hacerlo en varias filas.
- **Borrado**: al borrar una fila se pierde información no relacionada.

### Dependencias funcionales

`A → B` significa que cada valor de `A` determina un único valor de `B`. Ejemplo: `id_cliente → nombre, perfil_riesgo`.

- **Dependencia completa**: `B` depende de toda la clave compuesta.
- **Dependencia parcial**: depende solo de una parte.
- **Dependencia transitiva**: `A → B` y `B → C`, con `B` no clave.

### Formas normales

| Forma | Regla | Qué elimina |
|---|---|---|
| 1FN | Valores atómicos | Campos multivaluados |
| 2FN | 1FN + dependencia completa de la PK | Dependencias parciales |
| 3FN | 2FN + ninguna dependencia transitiva | Dependencias transitivas |
| BCNF | Todo determinante es clave candidata | Anomalías con claves compuestas |

En la práctica, una base de datos en 3FN suele ser suficiente. La **desnormalización** introduce redundancia controlada para mejorar lecturas, pero debe justificarse.

### Ejemplo

Tabla inicial:

| id_operacion | cliente | email | producto | gestora | comision | cantidad |
|---|---|---|---|---|---|---:|
| 1 | Ana | ana@example.com | Indexa RV Global | Indexa | 0,35 | 120 |
| 2 | Ana | ana@example.com | Bitcoin | Bit2Me | 1,00 | 0,15 |
| 3 | Luis | luis@example.com | Indexa RF Europa | Indexa | 0,25 | 200 |

Problemas: el email depende del cliente; la gestora y la comisión dependen del producto; hay redundancia.

Descomposición en 3FN:

```text
CLIENTE (id_cliente, nombre, email)
· PK: (id_cliente)
· AK: (email)

PRODUCTO (id_producto, nombre, id_gestora, comision)
· PK: (id_producto)
· FK: (id_gestora) → GESTORA

GESTORA (id_gestora, nombre)
· PK: (id_gestora)

OPERACION (id_operacion, id_cliente, id_producto, cantidad)
· PK: (id_operacion)
· FK: (id_cliente) → CLIENTE
· FK: (id_producto) → PRODUCTO
```

## 5. Diccionario de datos

Documenta cada tabla y campo: nombre, tipo, nulabilidad, clave, restricción y descripción.

| Tabla | Campo | Tipo | Nulo | Clave | Descripción |
|---|---|---|---|---|---|
| clientes | id | INTEGER | No | PK | Identificador |
| clientes | email | TEXT | No | AK | Correo único |
| clientes | perfil_riesgo | TEXT | No | — | conservador/moderado/agresivo |
| cuentas | id_cliente | INTEGER | No | FK | Titular |
| operaciones | id_cuenta | INTEGER | No | FK | Cuenta de la operación |

## Actividades

### Práctica guiada · Normalizar una tabla de operaciones

Partimos de esta tabla:

| id_op | cliente | ciudad | producto | tipo_producto | gestora | comision | cantidad |
|---|---|---|---|---|---|---|---:|
| 1 | Ana | Santa Cruz | Indexa RV Global | fondo_indexado | Indexa | 0,35 | 120 |
| 2 | Ana | Santa Cruz | Bitcoin | cripto | Bit2Me | 1,00 | 0,15 |
| 3 | Luis | La Laguna | Indexa RF Europa | fondo_indexado | Indexa | 0,25 | 200 |
| 4 | Luis | La Laguna | Oro físico | metal | — | 0,50 | 2 |

1. Identifica las dependencias funcionales.
2. Comprueba 1FN, 2FN y 3FN.
3. Propón el esquema relacional final con PK y FK.
4. Redacta el diccionario de datos de `operaciones`.

??? success "Solución orientativa"
    `id_op → cliente, producto, cantidad`; `cliente → ciudad`; `producto → tipo_producto, gestora, comision`. La tabla no está en 2FN si la PK es compuesta; con `id_op` simple, las dependencias transitivas `id_op → producto → gestora/comision` y `id_op → cliente → ciudad` incumplen 3FN. Tablas: `CIUDAD(id, nombre)`, `CLIENTE(id, nombre, id_ciudad)`, `GESTORA(id, nombre)`, `PRODUCTO(id, nombre, tipo, id_gestora, comision)`, `OPERACION(id, id_cliente, id_producto, cantidad)`. `comision` puede depender del producto y del contrato; si varía por operación, se guarda en `OPERACION`.

### Reto · Detectar la anomalía

Explica qué anomalía de actualización, inserción o borrado aparece en cada caso:

- Cambiar el nombre de una gestora en la tabla inicial.
- Añadir un producto que todavía no tiene operaciones.
- Borrar la última operación de un cliente y perder su ciudad.

## Autoevaluación

<div class="quiz">
<script type="application/json">
{
  "title": "UT3 · Modelo relacional y normalización",
  "questions": [
    {"q": "¿Qué es una clave candidata?", "options": ["Una superclave mínima que identifica una fila", "Una clave ajena", "Un índice", "Una columna que admite NULL"], "answer": 0, "explain": "Toda clave candidata puede ser primaria."},
    {"q": "¿Qué impide la integridad de entidad?", "options": ["Que la PK sea NULL o se repita", "Que la FK sea NULL", "Que haya dos filas parecidas", "Que exista un índice"], "answer": 0, "explain": "La PK debe ser única y no nula."},
    {"q": "¿Cómo se comprueba un NULL?", "options": ["IS NULL", "= NULL", "== NULL", "NULL()"], "answer": 0, "explain": "Las comparaciones con = NULL no funcionan."},
    {"q": "¿Qué elimina la 2FN?", "options": ["Dependencias parciales de una clave compuesta", "Campos multivaluados", "Dependencias transitivas", "Claves ajenas"], "answer": 0, "explain": "2FN exige dependencia completa de la clave."},
    {"q": "¿Qué elimina la 3FN?", "options": ["Dependencias transitivas", "Valores atómicos", "Claves candidatas", "Índices"], "answer": 0, "explain": "Los atributos no clave no deben depender de otros no clave."},
    {"q": "¿Qué es desnormalizar?", "options": ["Introducir redundancia controlada para mejorar el rendimiento", "Eliminar todas las claves", "Convertir a NoSQL", "Borrar índices"], "answer": 0, "explain": "Se hace con justificación y control."},
    {"q": "¿Qué tipo de clave es `fondos.id_producto`?", "options": ["PK y FK a la vez", "Solo FK", "Solo PK", "Clave alternativa"], "answer": 0, "explain": "Identifica el subtipo y referencia el producto general."}
  ]
}
</script>
</div>

## Resumen

- El modelo relacional organiza datos en relaciones con valores atómicos.
- PK, AK y FK garantizan identidad y referencias.
- `NULL` es ausencia de información.
- La normalización evita redundancia y anomalías.
- 1FN, 2FN, 3FN y BCNF se aplican de forma progresiva.
- El diccionario de datos documenta el esquema.
