---
icon: lucide/archive
---

# UT1 · Fundamentos de datos y SGBD

!!! abstract "Propuesta didáctica"
    **RA1** · Reconoce los elementos de las bases de datos analizando sus funciones y valorando la utilidad de los sistemas gestores. **8 h.**

    Criterios: RA1.a, RA1.b, RA1.c, RA1.d, RA1.e, RA1.f, RA1.g, RA1.h, RA1.i y RA1.j.

## 1. Dato, información y conocimiento

Un **dato** es un hecho registrado: `25`, `2025-03-31`, `Ana`. Aislado no permite decidir nada. La **información** aparece cuando los datos se organizan y se interpretan en un contexto: «Ana tiene 25 años y su cartera ha subido un 4,2 % este trimestre». El **conocimiento** es la capacidad de usar esa información para decidir: rebalancear la cartera, avisar de un riesgo o proponer un producto alternativo.

```text
Dato → Información → Conocimiento → Decisión
```

En InverBank, un movimiento suelto (`compra`, `120`, `100,50`) es un dato. Saber que Ana compró 120 participaciones del fondo indexado a 100,50 € es información. Decidir que su perfil moderado está asumiendo demasiado riesgo es conocimiento.

## 2. Ficheros y bases de datos

Antes de los SGBD, las aplicaciones guardaban la información en **ficheros**. Un fichero es una secuencia de bytes con una estructura; contiene **registros** y cada registro se divide en **campos**.

| Tipo de fichero | Acceso | Ventaja | Limitación |
|---|---|---|---|
| Secuencial | Recorre desde el principio | Sencillo y compacto | Lento para consultas puntuales |
| Secuencial encadenado | Punteros entre registros | Inserciones flexibles | Fragmentación |
| Indexado | Índice → dirección | Búsqueda rápida por clave | Mantenimiento del índice |
| Acceso directo | Cálculo de posición | Muy rápido | Estructura rígida |

Los ficheros planos (CSV, TXT) siguen siendo útiles para intercambiar datos, pero presentan problemas cuando varias personas o aplicaciones trabajan a la vez:

- **Redundancia**: el mismo dato aparece en varios ficheros.
- **Inconsistencia**: una copia se actualiza y otra no.
- **Dependencia física-lógica**: cambiar el formato obliga a cambiar los programas.
- **Concurrencia**: dos procesos pueden sobrescribirse.
- **Seguridad**: no hay usuarios, permisos ni auditoría centralizada.

Una **base de datos** es un conjunto de datos interrelacionados, con integridad y redundancia mínima, accesible por varios usuarios y aplicaciones. Los **metadatos** describen su estructura y se guardan en el **diccionario de datos**.

## 3. Modelos de datos

Un **modelo de datos** es un conjunto de herramientas conceptuales para describir datos, relaciones, semántica y restricciones.

| Modelo | Idea principal | Uso típico |
|---|---|---|
| Jerárquico | Árbol, un padre y muchos hijos | Sistemas antiguos |
| En red | Grafo, varios padres | Sistemas antiguos |
| Relacional | Tablas y claves | Banca, ERP, aplicaciones web |
| Orientado a objetos | Objetos, herencia | Aplicaciones complejas |
| Multidimensional | Cubos, hechos y dimensiones | Data Warehouse, OLAP |
| Documental | Documentos JSON | Catálogos, perfiles, contenido |
| Clave-valor | Clave → valor | Caché, sesiones, colas |
| Columnar | Datos por columnas | Analítica de grandes volúmenes |
| Grafos | Nodos y aristas | Redes sociales, fraude |
| Vectorial | Embeddings y similitud | IA generativa, RAG |

En InverBank el núcleo es **relacional** porque las cuentas, operaciones y posiciones tienen relaciones claras y se actualizan con frecuencia. El catálogo de productos y las noticias encajan bien en un modelo **documental**.

## 4. Clasificación de las bases de datos

### Según el modelo

Relacionales, documentales, clave-valor, columnares, de grafos, vectoriales, jerárquicas, en red y orientadas a objetos.

### Según la ubicación

| Tipo | Descripción | Ejemplo |
|---|---|---|
| Centralizada | Un único servidor | MySQL en un servidor de aula |
| Cliente-servidor | Clientes acceden por red | PostgreSQL + DBeaver |
| Distribuida | Datos repartidos entre nodos | MongoDB Atlas, Cassandra |
| Cloud | Servicio gestionado | Amazon RDS, Azure SQL |
| Embebida | La BD vive dentro de la aplicación | SQLite en un móvil |

### Según el uso

Individual, compartida, de acceso público, privada, estática o dinámica, de datos actuales, documental o de directorio.

## 5. Sistemas gestores de bases de datos

Un **SGBD** (*DBMS*) es el software que crea, consulta, modifica y administra bases de datos. No es lo mismo que la base de datos: SQLite, PostgreSQL, MySQL, Oracle, SQL Server o MongoDB son SGBD; `inverbank.sqlite` es una base de datos.

### Funciones

- **Independencia** entre datos y aplicaciones.
- **Eficiencia** en el almacenamiento y las consultas.
- **Seguridad**: autenticación, autorización y auditoría.
- **Integridad**: reglas, restricciones y transacciones.
- **Concurrencia**: varios usuarios sin pisarse.
- **Administración**: copias, recuperación, monitorización y distribución.

### Componentes

1. **Diccionario de datos**: metadatos, estructuras, restricciones, usuarios y permisos.
2. **Espacio de datos**: donde se almacenan los datos.
3. **Herramientas**: DDL, DML, DCL, copias, importación/exportación, distribución.
4. **Motor de consultas**: parser, optimizador y ejecutor.
5. **Gestor de transacciones y concurrencia**.
6. **Gestor de recuperación**.

### Arquitectura ANSI/SPARC

| Nivel | Qué representa | Ejemplo |
|---|---|---|
| Externo | Vistas de cada usuario o aplicación | Vista `cartera_cliente` |
| Conceptual | Estructura lógica completa | Tablas `clientes`, `cuentas`, `operaciones` |
| Interno | Almacenamiento físico, índices y ficheros | Páginas, B-tree, WAL |

Esta arquitectura proporciona **independencia lógica** (cambiar el esquema conceptual sin reescribir las vistas) e **independencia física** (cambiar índices o ficheros sin cambiar el esquema lógico).

### Clasificación de SGBD

- Por modelo: relacional, documental, clave-valor, columnar, grafo.
- Por licencia: propietario (Oracle, SQL Server) o libre (PostgreSQL, SQLite, MongoDB).
- Por arquitectura: monousuario, cliente-servidor, distribuido, cloud.
- Por carga: OLTP (transacciones) u OLAP (análisis).

## 6. Bases de datos distribuidas y fragmentación

Una base de datos **distribuida** reparte los datos entre varios nodos. Ventajas: escalabilidad, disponibilidad y proximidad a los usuarios. Inconvenientes: complejidad, latencia, consistencia y sincronización.

| Técnica | Qué hace | Ejemplo en InverBank |
|---|---|---|
| Fragmentación horizontal | Reparte filas por criterio | Clientes de Canarias en un nodo y de Madrid en otro |
| Fragmentación vertical | Reparte columnas | Datos personales en un nodo y datos financieros en otro |
| Fragmentación mixta | Combina ambas | Por sede y por tipo de dato |
| Replicación | Copia completa en varios nodos | Réplica de lectura en Lisboa |
| Sharding | Particiona por clave | Operaciones por `id_cliente` |

La **replicación** mejora la disponibilidad y la lectura, pero introduce retraso. El **teorema CAP** dice que ante una partición de red hay que elegir entre consistencia y disponibilidad. Los sistemas NoSQL suelen optar por **BASE** (Basically Available, Soft state, Eventually consistent), mientras que los relacionales priorizan **ACID**.

## 7. Protección de datos

El **RGPD** (UE 2016/679) y la **LOPDGDD** (LO 3/2018) regulan el tratamiento de datos personales. En InverBank se aplican a nombres, DNI, IBAN, teléfonos, huellas, datos de salud o ideología.

Principios:

- Licitud, lealtad y transparencia.
- Limitación de la finalidad.
- Minimización de datos.
- Exactitud.
- Limitación del plazo de conservación.
- Integridad y confidencialidad.
- Responsabilidad proactiva.

Derechos: acceso, rectificación, supresión, oposición, limitación, portabilidad y a no ser objeto de decisiones automatizadas.

Obligaciones: consentimiento informado, política de privacidad, registro de actividades de tratamiento, medidas de seguridad, notificación de brechas en 72 horas, evaluación de impacto y delegado de protección de datos cuando corresponda.

!!! warning "Aplicación al diseño"
    No guardes datos que no necesitas. Si un dato es sensible, cifra, restringe el acceso y audita. Una tabla `clientes` no debería contener la contraseña en texto plano ni la historia clínica si no es imprescindible.

## 8. Big Data e inteligencia de negocio

**Big Data** se caracteriza por las 5 V: volumen, velocidad, variedad, veracidad y valor. En banca se usa para detección de fraude, scoring de crédito, segmentación de clientes y análisis de mercado.

| Concepto | Pregunta | Herramienta |
|---|---|---|
| OLTP | ¿Qué ha pasado con esta operación? | PostgreSQL, MySQL |
| Data Warehouse | ¿Cómo ha evolucionado la cartera? | Modelo estrella, OLAP |
| Business Intelligence | ¿Qué informe necesitamos? | Power BI, Tableau |
| Data Analytics | ¿Qué patrones hay? | Python, R, SQL |
| Data Science | ¿Qué pasará? | Machine Learning |

Un **data lake** guarda datos brutos; un **data warehouse** guarda datos modelados para consulta. ETL extrae, transforma y carga; ELT carga primero y transforma después.

## Actividades

### Práctica guiada · Auditoría de ficheros legacy

InverBank conserva dos CSV: [`clientes-legacy.csv`](assets/db/clientes-legacy.csv) y [`operaciones-legacy.csv`](assets/db/operaciones-legacy.csv). Se han detectado estos problemas:

- Un cliente con email duplicado.
- Una operación con `id_cliente` inexistente.
- Una fecha en formato `DD/MM/AAAA` y otra en `AAAA-MM-DD`.
- Un saldo con coma decimal y otro con punto.

1. Enumera los errores y propone una corrección.
2. Indica qué problemas de integridad y concurrencia aparecen si dos oficinas editan el mismo CSV.
3. Justifica si InverBank necesita una BD centralizada o distribuida.
4. Elige el modelo de datos para: catálogo de productos, operaciones, noticias y preferencias de clientes.

??? success "Orientación"
    Centralizada con réplicas de lectura para las oficinas; relacional para clientes, cuentas, operaciones y posiciones; documental para noticias y preferencias; clave-valor para sesiones y caché. La integridad referencial exige que `operaciones.id_cuenta` exista en `cuentas`; un CSV no lo garantiza.

### Reto · Informe de arquitectura

Redacta un informe de una página para InverBank con: arquitectura propuesta, SGBD recomendado, política de fragmentación, medidas RGPD y un cuadro de mando de tres indicadores (patrimonio gestionado, número de operaciones, rentabilidad media).

## Autoevaluación

<div class="quiz">
<script type="application/json">
{
  "title": "UT1 · Comprueba lo que sabes",
  "questions": [
    {"q": "¿Qué diferencia hay entre dato e información?", "options": ["El dato es un hecho registrado; la información es el dato interpretado en un contexto", "Son sinónimos", "La información es un fichero y el dato una tabla", "El dato siempre es numérico"], "answer": 0, "explain": "La información surge cuando los datos se organizan e interpretan."},
    {"q": "¿Cuál es una función de un SGBD?", "options": ["Asegurar integridad, seguridad y concurrencia", "Sustituir al sistema operativo", "Diseñar la interfaz gráfica de la aplicación", "Comprimir imágenes"], "answer": 0, "explain": "El SGBD gestiona el acceso, la integridad y la concurrencia."},
    {"q": "En ANSI/SPARC, ¿qué nivel representa las vistas de cada usuario?", "options": ["Externo", "Conceptual", "Interno", "Físico"], "answer": 0, "explain": "El nivel externo contiene las vistas particulares."},
    {"q": "¿Qué técnica reparte filas entre nodos?", "options": ["Fragmentación horizontal", "Fragmentación vertical", "Replicación completa", "Normalización"], "answer": 0, "explain": "La fragmentación horizontal distribuye filas por un criterio."},
    {"q": "¿Qué norma regula la protección de datos personales en la UE?", "options": ["RGPD", "ISO 9001", "WCAG", "SQL-92"], "answer": 0, "explain": "El RGPD es el Reglamento General de Protección de Datos."},
    {"q": "¿Qué modelo encaja mejor para noticias y perfiles con atributos variables?", "options": ["Documental", "Jerárquico", "Relacional puro", "Columnar"], "answer": 0, "explain": "Los documentos JSON permiten estructuras variables."},
    {"q": "¿Qué propiedad garantiza que una transacción se ejecuta completa o no se ejecuta?", "options": ["Atomicidad", "Durabilidad", "Aislamiento", "Consistencia"], "answer": 0, "explain": "La atomicidad evita estados intermedios."},
    {"q": "¿Qué indica el teorema CAP?", "options": ["Ante una partición hay que elegir entre consistencia y disponibilidad", "Que toda BD debe ser relacional", "Que SQL es más rápido que NoSQL", "Que los datos siempre son consistentes"], "answer": 0, "explain": "CAP describe el compromiso en sistemas distribuidos."}
  ]
}
</script>
</div>

## Resumen

- Dato, información y conocimiento son niveles distintos.
- Los ficheros no garantizan integridad ni concurrencia.
- El modelo relacional domina la banca; NoSQL complementa con documentos, clave-valor, grafos o columnas.
- Un SGBD aporta independencia, seguridad, integridad y concurrencia.
- Las bases distribuidas reparten y replican datos; la fragmentación puede ser horizontal, vertical o mixta.
- RGPD y LOPDGDD condicionan el diseño y la explotación de datos personales.
- Big Data y BI convierten datos en información para decidir.

## Referencias

- Araneda, P. *Base de Datos: el camino de los datos a la información*.
- Medrano, A. *Bases de datos · 1DAW*, IES Severo Ochoa.
- RGPD (UE) 2016/679 y LOPDGDD 3/2018.
- BOE-A-2023-13221, módulo 0484.
