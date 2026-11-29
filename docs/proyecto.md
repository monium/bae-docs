---
icon: lucide/trophy
---

# Proyecto integrador · InverBank

!!! abstract "Proyecto transversal"
    Demuestra que sabes diseñar, implementar, consultar, proteger y documentar una base de datos completa. Sirve para RA1–RA7 y se entrega por fases.

## 1. Escenario

InverBank quiere sustituir sus hojas de cálculo por una base de datos profesional. Debes construir el sistema que gestione:

- Clientes, oficinas, gestores y gestoras.
- Productos: fondos indexados, fondos de gestión activa, ETFs, criptomonedas, oro, plata y cuentas remuneradas.
- Cuentas, operaciones, posiciones, cotizaciones y watchlist.
- Usuarios, permisos, transacciones y auditoría.
- Un catálogo documental complementario en MongoDB.

## 2. Fases y entregables

| Fase | Entregable | RA |
|---|---|---|
| 1. Análisis | Informe de requisitos, tipos de datos y normativa RGPD | RA1 |
| 2. Diseño conceptual | Diagrama E/R con cardinalidades, entidades débiles y especialización | RA6 |
| 3. Diseño lógico | Esquema relacional, claves, integridad, normalización y diccionario de datos | RA6 |
| 4. Implementación | Scripts DDL para SQLite y PostgreSQL, datos de prueba e índices | RA2 |
| 5. Consultas | 20 consultas justificadas y 3 vistas de informe | RA3 |
| 6. Datos y transacciones | Scripts DML, transferencia segura y pruebas de concurrencia | RA4 |
| 7. Programación | 2 procedimientos, 2 funciones, 2 triggers, 1 evento y 1 cursor | RA5 |
| 8. NoSQL | Colección MongoDB, 5 consultas y justificación del modelado | RA7 |
| 9. Documentación | Memoria, manual de instalación, pruebas y defensa | Todos |

## 3. Requisitos mínimos

- Al menos 10 tablas relacionadas.
- PK, FK, `UNIQUE`, `CHECK`, `NOT NULL` y `DEFAULT`.
- Al menos 3 índices justificados.
- Al menos 3 vistas.
- 2 usuarios/roles con privilegios diferentes.
- 2 procedimientos y 2 funciones.
- 2 triggers y 1 evento o tarea programada.
- 1 cursor y manejo de excepciones.
- 1 colección MongoDB con 5 consultas.
- Datos de prueba coherentes: 10 clientes, 12 productos, 30 operaciones.

## 4. Rúbrica

| Criterio | 0–4 | 5–6 | 7–8 | 9–10 |
|---|---|---|---|---|
| Diseño E/R | Incompleto | Entidades básicas | Cardinalidades y claves correctas | Especialización y restricciones documentadas |
| Normalización | Sin normalizar | 1FN/2FN | 3FN | 3FN/BCNF justificada |
| DDL | Errores | Tablas básicas | Restricciones e índices | Scripts SQLite y PostgreSQL completos |
| Consultas | Muy simples | Filtros y joins | Agregación y subconsultas | Optimización y vistas |
| Transacciones | No usa | `COMMIT` básico | `ROLLBACK` y `SAVEPOINT` | Concurrencia y bloqueos |
| Programación | No entrega | Procedimientos simples | Funciones y triggers | Cursores, excepciones y eventos |
| NoSQL | No entrega | Colección básica | CRUD y consultas | Modelado y aggregation justificados |
| Documentación | Escasa | Correcta | Clara y completa | Profesional, con pruebas y defensa |

## 5. Entrega

- `apellidos_nombre_inverbank.zip` con:
  - `docs/memoria.pdf`
  - `sql/inverbank.sqlite.sql`
  - `sql/inverbank.postgres.sql`
  - `sql/consultas.sql`
  - `sql/programacion.sql`
  - `nosql/inverbank.js`
  - `README.md`
- La memoria debe incluir: portada, índice, requisitos, diseño, implementación, pruebas, conclusiones y referencias.
- La defensa será de 10 minutos: 5 de exposición y 5 de preguntas.

## 6. Consejos

1. Empieza por el E/R y valida las cardinalidades con datos.
2. Normaliza antes de implementar.
3. Prueba cada script desde una base vacía.
4. Guarda una copia antes de cambios destructivos.
5. Documenta las decisiones y las restricciones que no caben en el esquema.
6. No copies una solución sin entenderla: la defensa lo demuestra.
