---
icon: lucide/arrow-right-left
---

# UT4 · Transformación E/R → relacional

!!! abstract "Propuesta didáctica"
    **RA6** · Diseña modelos relacionales normalizados interpretando diagramas entidad/relación. **7 h.**

    Criterios: RA6.b, RA6.c, RA6.d, RA6.e, RA6.f, RA6.h.

## 1. Reglas de transformación

| Elemento E/R | Tabla resultante |
|---|---|
| Entidad fuerte | Una tabla con su clave primaria |
| Entidad débil | Tabla con PK compuesta: clave de la entidad fuerte + clave parcial |
| Relación 1:1 | FK en uno de los lados, con `UNIQUE` |
| Relación 1:N | FK en el lado N |
| Relación N:M | Tabla intermedia con PK compuesta y dos FK |
| Atributo multivaluado | Tabla propia con FK |
| Generalización | Una tabla general + subtipos, o tabla única con discriminador |
| Agregación | Tabla de la relación con su propia clave |

## 2. Ejemplo InverBank

```text
CLIENTE (id, nombre, apellidos, email, perfil_riesgo, id_oficina*)
· PK: (id)
· FK: (id_oficina) → OFICINA

CUENTA (id, id_cliente*, iban, tipo, saldo, divisa)
· PK: (id)
· FK: (id_cliente) → CLIENTE

OPERACION (id, id_cuenta*, id_producto*, tipo, cantidad, precio, comision, fecha)
· PK: (id)
· FK: (id_cuenta) → CUENTA
· FK: (id_producto) → PRODUCTO

POSICION (id_cuenta*, id_producto*, cantidad, precio_medio)
· PK: (id_cuenta, id_producto)
· FK: (id_cuenta) → CUENTA
· FK: (id_producto) → PRODUCTO

COTIZACION (id_producto*, fecha, precio)
· PK: (id_producto, fecha)
· FK: (id_producto) → PRODUCTO
```

`POSICION` es una relación N:M entre cuentas y productos. `COTIZACION` es una entidad débil: su PK incluye la clave del producto.

## 3. Relaciones 1:1

Se puede poner la FK en cualquiera de las dos tablas. Criterios:

- Si una participación es total, la FK va en la tabla de participación total.
- Si ambas son opcionales, se elige la tabla que evite más `NULL`.
- La FK debe ser `UNIQUE` para garantizar el 1:1.

Ejemplo: `productos` y `fondos`. La FK `fondos.id_producto` es PK y FK; además es `UNIQUE` implícitamente.

## 4. Generalización

### Opción A · Tabla por subtipo

```text
PRODUCTO (id, nombre, tipo, riesgo, comision)
FONDO (id_producto*, benchmark, gestion)
ETF (id_producto*, indice, replicacion)
CRIPTO (id_producto*, red, capitalizacion)
METAL (id_producto*, metal, unidad)
CUENTA_REMUNERADA (id_producto*, tin, plazo_meses)
```

Ventajas: integridad y atributos específicos. Inconvenientes: más joins.

### Opción B · Tabla única con discriminador

```text
PRODUCTO (id, nombre, tipo, riesgo, comision,
          benchmark, gestion, indice, replicacion,
          red, capitalizacion, metal, unidad, tin, plazo_meses)
```

Ventajas: consultas sencillas. Inconvenientes: muchos `NULL` y restricciones débiles.

### Opción C · Tabla por subclase con todos los atributos

Cada subtipo repite los atributos comunes. Es útil si los subtipos son muy independientes, pero complica las consultas globales.

!!! tip "Decisión"
    En InverBank usamos **tabla general + subtipos** porque el catálogo se consulta globalmente y cada tipo tiene atributos y reglas propias.

## 5. Restricciones que no caben en el modelo lógico

Algunas reglas no se pueden expresar solo con PK/FK:

- Un cliente agresivo puede contratar cripto; uno conservador no.
- La suma de posiciones no puede superar el límite de riesgo.
- Un gestor no puede ser cliente de su propia oficina.
- Una operación no puede tener fecha futura.
- La comisión depende del producto y del contrato.

Se documentan como **restricciones semánticas** y se implementan con:

- `CHECK` para reglas de fila.
- Triggers para reglas que consultan otras tablas.
- Procedimientos para operaciones complejas.
- Aplicación para reglas de negocio cambiantes.

## Actividades

### Práctica guiada · Transformar InverBank

Parte del E/R de la UT2 y genera el esquema relacional completo.

1. Identifica todas las tablas.
2. Marca PK, AK y FK.
3. Decide la estrategia de generalización y justifícala.
4. Documenta tres restricciones que no se puedan poner como `CHECK` simple.

??? success "Solución orientativa"
    Tablas: `oficinas`, `gestoras`, `gestores`, `clientes`, `productos`, `fondos`, `etfs`, `criptos`, `metales`, `cuentas_remuneradas`, `cuentas`, `operaciones`, `posiciones`, `cotizaciones`, `watchlist`, `auditoria`. Generalización con tabla general y subtipos 1:1. Restricciones: perfil de riesgo vs tipo de producto, límite agregado de cartera, gestor/cliente en la misma oficina. Se implementan con triggers o procedimientos.

### Reto · Del esquema a las reglas

Escribe el esquema relacional de `watchlist` y explica por qué no puede ser un atributo multivaluado de `clientes`.

## Autoevaluación

<div class="quiz">
<script type="application/json">
{
  "title": "UT4 · Transformación",
  "questions": [
    {"q": "¿Dónde va la FK en una relación 1:N?", "options": ["En el lado N", "En el lado 1", "En una tabla intermedia", "En ambas"], "answer": 0, "explain": "El lado N puede repetir la referencia."},
    {"q": "¿Cómo se transforma una relación N:M?", "options": ["Con una tabla intermedia con dos FK", "Con una FK en un lado", "Con un atributo multivaluado", "No se transforma"], "answer": 0, "explain": "La tabla intermedia tiene PK compuesta."},
    {"q": "¿Qué estrategia usa InverBank para los productos?", "options": ["Tabla general y subtipos", "Solo tabla única", "Solo tablas por subtipo", "No se modela"], "answer": 0, "explain": "Producto general y subtipos 1:1."},
    {"q": "¿Qué restricción necesita un trigger?", "options": ["Una regla que consulta otras tablas", "Un NOT NULL", "Una PK", "Un tipo INTEGER"], "answer": 0, "explain": "Los CHECK no pueden consultar otras tablas en SQLite."},
    {"q": "¿Qué es una entidad débil?", "options": ["Una entidad cuya PK incluye la clave de otra", "Una entidad sin relaciones", "Una entidad con pocos datos", "Una vista"], "answer": 0, "explain": "Cotización depende de producto."}
  ]
}
</script>
</div>

## Resumen

- Cada entidad fuerte se convierte en tabla.
- Las relaciones 1:N llevan la FK al lado N.
- Las N:M necesitan tabla intermedia.
- Las entidades débiles tienen PK compuesta.
- La generalización se resuelve con tabla general y subtipos o con una tabla única.
- Las reglas no expresables se documentan y se implementan con triggers, procedimientos o aplicación.
