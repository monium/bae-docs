---
icon: lucide/network
---

# UT2 · Diseño conceptual E/R

!!! abstract "Propuesta didáctica"
    **RA6** · Diseña modelos relacionales normalizados interpretando diagramas entidad/relación. **10 h.**

    Criterios: RA6.a, RA6.b, RA6.c, RA6.d, RA6.e.

## 1. Del requisito al modelo

Diseñar una base de datos es traducir necesidades de negocio a una estructura. El **modelo conceptual** describe qué datos tenemos y cómo se relacionan, sin depender de un SGBD concreto. Después llegan el modelo lógico (relacional) y el físico (SQL).

```text
Requisitos → Modelo conceptual E/R → Modelo lógico → Modelo físico → Implementación
```

En InverBank el requisito inicial es: «gestionar clientes, sus cuentas, los productos de inversión contratados, las operaciones y las cotizaciones».

## 2. Entidades y atributos

Una **entidad** es un objeto o concepto con existencia propia: cliente, cuenta, producto, operación. Un **atributo** es una propiedad de la entidad.

| Tipo de atributo | Ejemplo |
|---|---|
| Simple | `nombre`, `saldo` |
| Compuesto | `dirección` → calle, ciudad, código postal |
| Multivaluado | `teléfonos` de un cliente |
| Derivado | `edad` a partir de `fecha_nacimiento` |
| Clave | `id_cliente`, `iban` |

Cada entidad tiene un **identificador** o clave candidata. En el modelo conceptual se subraya.

## 3. Relaciones y cardinalidades

Una **relación** asocia entidades. La **cardinalidad** indica cuántas ocurrencias de una entidad pueden relacionarse con la otra.

| Cardinalidad | Ejemplo InverBank | Regla práctica |
|---|---|---|
| 1:1 | Producto `cripto` → `criptos` | Una fila de cada lado |
| 1:N | Cliente → cuentas | La FK va en el lado N |
| N:M | Cliente ↔ producto favorito | Necesita tabla intermedia |

La **participación** puede ser total (toda ocurrencia participa) o parcial (puede no participar). En el diagrama se representa con línea doble o simple.

### Entidades débiles

Una entidad débil no tiene identificador propio y depende de otra. En InverBank, una **cotización** se identifica por `(id_producto, fecha)`: no existe una cotización sin producto.

```mermaid
erDiagram
  CLIENTE ||--o{ CUENTA : tiene
  CUENTA ||--o{ OPERACION : registra
  PRODUCTO ||--o{ OPERACION : interviene
  PRODUCTO ||--o{ COTIZACION : cotiza
  CLIENTE }o--o{ PRODUCTO : sigue
```

## 4. Modelo E/R extendido

### Generalización y especialización

Un **producto** comparte atributos (`id`, `nombre`, `tipo`, `riesgo`, `comisión`) y cada tipo tiene atributos propios:

- Fondo: benchmark, gestión indexada/activa.
- ETF: índice, replicación.
- Cripto: red, capitalización.
- Metal: metal, unidad.
- Cuenta remunerada: TIN, plazo.

Se puede modelar con una entidad general **PRODUCTO** y subentidades **FONDO**, **ETF**, **CRIPTO**, **METAL** y **CUENTA_REMUNERADA**. La especialización puede ser total o parcial, y disjunta o solapada.

### Agregación

La **agregación** trata una relación como una entidad. Ejemplo: una **operación** relaciona cuenta y producto, y a su vez puede tener **comisiones** o **documentos** asociados.

## 5. Herramientas gráficas

- [dbdiagram.io](https://dbdiagram.io/) con DBML.
- [ERDPlus](https://erdplus.com/).
- draw.io o papel para bocetos.
- MySQL Workbench para el modelo físico.

Ejemplo DBML:

```dbml
Table CLIENTE {
  id integer [primary key]
  nombre varchar
  perfil_riesgo varchar
}

Table CUENTA {
  id integer [primary key]
  id_cliente integer [ref: > CLIENTE.id]
  iban varchar [unique]
  saldo decimal
}

Table PRODUCTO {
  id integer [primary key]
  nombre varchar
  tipo varchar
  riesgo integer
}
```

## Actividades

### Práctica guiada · Modelo E/R de InverBank

Diseña el diagrama E/R con estas reglas:

1. Un cliente puede tener varias cuentas; una cuenta pertenece a un solo cliente.
2. Una cuenta registra muchas operaciones; cada operación pertenece a una cuenta.
3. Una operación puede referirse a un producto.
4. Un producto tiene una gestora; una gestora gestiona varios productos.
5. Un cliente puede seguir varios productos y un producto puede ser seguido por varios clientes.
6. Cada producto tiene un subtipo con sus atributos propios.
7. Una cotización se identifica por producto y fecha.

??? success "Solución orientativa"
    Entidades: CLIENTE, OFICINA, GESTOR, GESTORA, PRODUCTO, CUENTA, OPERACION, COTIZACION. Relaciones: CLIENTE–CUENTA (1:N), CUENTA–OPERACION (1:N), PRODUCTO–OPERACION (1:N), GESTORA–PRODUCTO (1:N), CLIENTE–PRODUCTO (N:M con `watchlist`), PRODUCTO–COTIZACION (1:N, entidad débil con PK compuesta). Especialización de PRODUCTO en FONDO, ETF, CRIPTO, METAL y CUENTA_REMUNERADA. `OPERACION` puede agregar documentos o comisiones.

### Reto · Reglas de negocio

Añade al diagrama estas reglas y explica dónde se representan:

- Un cliente solo puede contratar cripto si su perfil es agresivo.
- La suma de posiciones de un cliente no puede superar su límite de riesgo.
- Una operación debe tener fecha y estado.
- Un gestor no puede ser cliente de su propia oficina.

!!! tip "Pista"
    Algunas reglas no se pueden expresar solo con cardinalidades. Se documentan como restricciones semánticas y se implementan con `CHECK`, triggers o procedimientos.

## Autoevaluación

<div class="quiz">
<script type="application/json">
{
  "title": "UT2 · Diseño E/R",
  "questions": [
    {"q": "¿Qué representa una entidad?", "options": ["Un objeto o concepto con existencia propia", "Una fila de una tabla física", "Un índice", "Una consulta"], "answer": 0, "explain": "La entidad representa un objeto del dominio."},
    {"q": "En una relación 1:N, ¿dónde va la clave ajena?", "options": ["En el lado N", "En el lado 1", "En una tabla intermedia siempre", "No se necesita"], "answer": 0, "explain": "El lado N puede repetir la referencia al lado 1."},
    {"q": "¿Qué es una entidad débil?", "options": ["Una entidad que depende de otra para identificarse", "Una entidad sin atributos", "Una entidad con muchos registros", "Una entidad que no tiene relaciones"], "answer": 0, "explain": "Su clave incorpora la clave de la entidad de la que depende."},
    {"q": "¿Qué modela una generalización?", "options": ["Una entidad general con subentidades especializadas", "Una relación N:M", "Un índice compuesto", "Una vista"], "answer": 0, "explain": "Permite compartir atributos y especializar."},
    {"q": "¿Qué herramienta usa DBML?", "options": ["dbdiagram.io", "Excel", "Postman", "Docker"], "answer": 0, "explain": "dbdiagram.io permite definir tablas con DBML."},
    {"q": "¿Qué cardinalidad tiene cliente–producto favorito?", "options": ["N:M", "1:1", "1:N", "0:1"], "answer": 0, "explain": "Un cliente sigue varios productos y un producto es seguido por varios clientes."}
  ]
}
</script>
</div>

## Resumen

- El modelo conceptual no depende del SGBD.
- Entidades, atributos y relaciones describen el dominio.
- Las cardinalidades 1:1, 1:N y N:M determinan las claves.
- Las entidades débiles tienen clave compuesta.
- La generalización agrupa atributos comunes; la agregación trata una relación como entidad.
- Las reglas que no caben en el diagrama se documentan como restricciones semánticas.
