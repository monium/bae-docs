---
icon: lucide/database
---

# Bases de Datos · 1DAW

Apuntes, laboratorios y prácticas del módulo **Bases de Datos (0484)** del ciclo de Desarrollo de Aplicaciones Web. El hilo conductor es **InverBank**, un banco ficticio con clientes, cuentas, fondos indexados, fondos de gestión activa, ETFs, criptomonedas, oro, plata y cuentas remuneradas.

!!! info "Cómo usar este material"
    Cada unidad combina teoría breve, ejemplos ejecutables, un laboratorio SQL y actividades con solución plegable. Los cuestionarios y juegos del aula virtual sirven para practicar; las pruebas de RA se realizan en Moodle.

## Las 14 unidades

| UT | Contenido | RA | Horas |
|---|---|---|---:|
| [UT1 · Fundamentos](01-fundamentos.md) | Datos, ficheros, SGBD, distribuidas, RGPD, Big Data | RA1 | 8 |
| [UT2 · Diseño E/R](02-diseno-er.md) | Entidades, relaciones, cardinalidades, especialización | RA6 | 10 |
| [UT3 · Modelo relacional](03-modelo-relacional.md) | Claves, integridad, normalización | RA6 | 10 |
| [UT4 · Transformación](04-transformacion.md) | Del diagrama E/R al esquema relacional | RA6 | 7 |
| [UT5 · DDL](05-ddl.md) | Tablas, tipos, restricciones, índices y vistas | RA2 | 7 |
| [UT6 · Consultas I](06-consultas-i.md) | `SELECT`, filtros, ordenación y joins | RA3 | 9 |
| [UT7 · Consultas II](07-consultas-ii.md) | Agregación, `GROUP BY`, ventanas e informes | RA3 | 7 |
| [UT8 · Consultas III](08-consultas-iii.md) | Subconsultas, CTE, `EXPLAIN` e índices | RA3 | 6 |
| [UT9 · DML y transacciones](09-dml-transacciones.md) | `INSERT`, `UPDATE`, `DELETE`, ACID y bloqueos | RA4 | 9 |
| [UT10 · DCL](10-dcl.md) | Usuarios, roles, `GRANT` y `REVOKE` | RA2 | 3 |
| [UT11 · Programación I](11-programacion-i.md) | Procedimientos, funciones y control de flujo | RA5 | 8 |
| [UT12 · Programación II](12-programacion-ii.md) | Triggers, eventos, cursores y excepciones | RA5 | 7 |
| [UT13 · NoSQL](13-nosql.md) | CAP, BASE, tipos de BD no relacionales y Big Data | RA7 | 7 |
| [UT14 · MongoDB](14-mongodb.md) | CRUD, modelado documental y aggregation pipeline | RA7 | 7 |

## Evaluación

- Cada RA vale **1/7** de la nota final.
- Dentro de cada RA: **40 % actividades + 60 % examen**.
- Para aprobar, **todos los RA deben alcanzar 5**.
- Hay 14 checkpoints, 7 pruebas de RA y 3 simulacros en Moodle.

[:octicons-arrow-right-24: Ver la evaluación completa](anexos/evaluacion.md)

## Empieza por aquí

<div class="grid cards" markdown>

-   🗄️ **Caso InverBank**

    Esquema, datos y consultas de ejemplo que se usan en todas las unidades.

    [:octicons-arrow-right-24: Conocer InverBank](anexos/caso-inverbank.md)

-   🧪 **Laboratorios SQL**

    Ejecuta consultas reales contra SQLite desde el navegador, sin instalar nada.

    [:octicons-arrow-right-24: Ir a la UT6](06-consultas-i.md)

-   🎮 **Sala de juegos**

    Data Duel, ModelaBank, SQL Quest, BankOps, PL/SQL Dungeon y NoSQL Island.

    [:octicons-arrow-right-24: Jugar y practicar](juegos/index.md)

-   🏦 **Proyecto integrador**

    Diseña, implementa y documenta la base de datos completa de InverBank.

    [:octicons-arrow-right-24: Ver el proyecto](proyecto.md)

</div>

## Anexos útiles

- [Entorno de trabajo](anexos/entorno.md): SQLite, PostgreSQL, DBeaver, MongoDB y Docker.
- [SQLite desde la terminal](sqlite3/index.md): guía rápida, paginación y comandos.
- [INNER JOIN paso a paso](sqlite3/joins.md): la composición interna con ejemplos.
- [Prácticas guiadas de SQLite](sqlite3/practicas-guiadas.md): 20 ejercicios con solución.
- [Errores comunes](sqlite3/errores-comunes.md): mensajes de error y cómo resolverlos.
- [Chuleta SQL](anexos/chuleta-sql.md), [PostgreSQL](anexos/chuleta-postgresql.md) y [MongoDB](anexos/chuleta-mongodb.md).
- [Glosario](anexos/glosario.md) y [referencias](anexos/referencias.md).

## Aula virtual

Los juegos, checkpoints, pruebas de RA y entregas están en Moodle:

[:octicons-arrow-right-24: Ir al aula virtual](https://www3.gobiernodecanarias.org/medusa/eforma/campus/course/view.php?id=117420)

!!! note "Convenciones"
    - Los bloques `sql` se pueden copiar o ejecutar en los laboratorios de esta web.
    - Los comandos que empiezan por punto (`.tables`, `.schema`, `.quit`) son de la consola `sqlite3`, no SQL.
    - Las soluciones están plegadas para que intentes el ejercicio primero.
    - SQLite se usa cuando es suficiente; PostgreSQL aparece para DCL, procedimientos, triggers, eventos, cursores y concurrencia.
