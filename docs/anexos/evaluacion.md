---
icon: lucide/scale
---

# Evaluación

## Peso de cada RA

Todos los resultados de aprendizaje valen lo mismo:

```text
Nota final = (RA1 + RA2 + RA3 + RA4 + RA5 + RA6 + RA7) / 7
```

| RA | Peso | Unidades |
|---|---:|---|
| RA1 | 1/7 ≈ 14,2857 % | UT1 |
| RA2 | 1/7 ≈ 14,2857 % | UT5, UT10 |
| RA3 | 1/7 ≈ 14,2857 % | UT6, UT7, UT8 |
| RA4 | 1/7 ≈ 14,2857 % | UT9 |
| RA5 | 1/7 ≈ 14,2857 % | UT11, UT12 |
| RA6 | 1/7 ≈ 14,2857 % | UT2, UT3, UT4 |
| RA7 | 1/7 ≈ 14,2857 % | UT13, UT14 |

Dentro de cada RA:

```text
RAi = 0,4 × Actividades + 0,6 × Examen
```

Para aprobar, todos los RA deben alcanzar 5. Si uno no llega, la nota final es la del RA suspenso.

## Instrumentos

| Instrumento | Dónde | Peso |
|---|---|---|
| Checkpoints de UT | Moodle | Actividades |
| Prácticas de UT | Moodle | Actividades |
| Juegos SCORM | Moodle | Actividades |
| Pruebas de RA | Moodle | Examen |
| Proyecto InverBank | Moodle | Actividades (7 ítems, uno por RA) |
| Simulacros T1–T3 | Moodle | Formativo, no computa |

!!! note "Proyecto"
    El proyecto se evalúa con una rúbrica por RA. En el libro de calificaciones hay un ítem `Proyecto · RAx` dentro de las actividades de cada RA, de modo que su nota se reparte sin romper el peso 1/7.

## Cobertura de criterios

### RA1 · Fundamentos

| CE | Unidad | Evidencia |
|---|---|---|
| RA1.a | UT1 | Práctica de ficheros y checkpoint |
| RA1.b | UT1 | Checkpoint de modelos |
| RA1.c | UT1 | Informe de arquitectura |
| RA1.d | UT1 | Checkpoint de SGBD |
| RA1.e | UT1 | Diccionario de datos |
| RA1.f | UT1 | Comparativa de SGBD |
| RA1.g | UT1 | Informe de distribuidas |
| RA1.h | UT1 | Ejercicio de fragmentación |
| RA1.i | UT1 | Caso RGPD |
| RA1.j | UT1, UT13 | Checkpoint de Big Data/BI |

### RA2 · Creación

| CE | Unidad | Evidencia |
|---|---|---|
| RA2.a | UT5 | Script DDL |
| RA2.b | UT5 | Creación de tablas |
| RA2.c | UT5 | Tipos de datos |
| RA2.d | UT5 | PK/FK |
| RA2.e | UT5 | Restricciones |
| RA2.f | UT5 | Vistas |
| RA2.g | UT10 | Roles y privilegios |
| RA2.h | UT5, UT10 | Herramientas y DCL |

### RA3 · Consultas

| CE | Unidad | Evidencia |
|---|---|---|
| RA3.a | UT6 | Checkpoint de herramientas |
| RA3.b | UT6 | Consultas simples |
| RA3.c | UT6 | INNER JOIN |
| RA3.d | UT6 | LEFT/RIGHT JOIN |
| RA3.e | UT7 | Agregación |
| RA3.f | UT8 | Subconsultas |
| RA3.g | UT8 | Múltiples selecciones |
| RA3.h | UT8 | EXPLAIN e índices |

### RA4 · Modificación

| CE | Unidad | Evidencia |
|---|---|---|
| RA4.a | UT9 | Checkpoint DML |
| RA4.b | UT9 | INSERT/UPDATE/DELETE |
| RA4.c | UT9 | INSERT ... SELECT |
| RA4.d | UT9 | Guiones |
| RA4.e | UT9 | Transacciones |
| RA4.f | UT9 | ROLLBACK/SAVEPOINT |
| RA4.g | UT9 | Bloqueos y concurrencia |
| RA4.h | UT9 | Integridad |

### RA5 · Programación

| CE | Unidad | Evidencia |
|---|---|---|
| RA5.a | UT11 | Automatización |
| RA5.b | UT11 | Ejecución de guiones |
| RA5.c | UT11 | Herramientas |
| RA5.d | UT11 | Guiones |
| RA5.e | UT11 | Funciones del SGBD |
| RA5.f | UT11 | Procedimientos y funciones |
| RA5.g | UT11 | Control de flujo |
| RA5.h | UT12 | Eventos y triggers |
| RA5.i | UT12 | Cursores |
| RA5.j | UT11, UT12 | Excepciones |

### RA6 · Diseño

| CE | Unidad | Evidencia |
|---|---|---|
| RA6.a | UT2, UT4 | Diagrama E/R |
| RA6.b | UT3, UT4 | Tablas del diseño |
| RA6.c | UT3, UT4 | Campos |
| RA6.d | UT3, UT4 | Relaciones |
| RA6.e | UT3, UT4 | Claves |
| RA6.f | UT3 | Integridad |
| RA6.g | UT3 | Normalización |
| RA6.h | UT4 | Restricciones no lógicas |

### RA7 · NoSQL

| CE | Unidad | Evidencia |
|---|---|---|
| RA7.a | UT13 | Checkpoint NoSQL |
| RA7.b | UT13 | Tipos y comparativa |
| RA7.c | UT14 | Documentos y colecciones |
| RA7.d | UT14 | CRUD y aggregation |
| RA7.e | UT14 | Índices y mongosh |

## Ejemplo de cálculo

Un alumno obtiene:

| RA | Actividades | Examen | Nota RA |
|---|---:|---:|---:|
| RA1 | 8,0 | 7,0 | 7,4 |
| RA2 | 7,0 | 6,0 | 6,4 |
| RA3 | 9,0 | 8,0 | 8,4 |
| RA4 | 6,0 | 5,0 | 5,4 |
| RA5 | 7,0 | 7,0 | 7,0 |
| RA6 | 8,0 | 6,0 | 6,8 |
| RA7 | 9,0 | 8,0 | 8,4 |

```text
Nota final = (7,4 + 6,4 + 8,4 + 5,4 + 7,0 + 6,8 + 8,4) / 7 = 7,11
```

Todos los RA superan 5, así que aprueba con 7,11.
