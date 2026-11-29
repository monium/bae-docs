---
icon: lucide/boxes
---

# UT13 · NoSQL y Big Data

!!! abstract "Propuesta didáctica"
    **RA7** · Gestiona la información almacenada en bases de datos no relacionales, evaluando y utilizando las posibilidades que proporciona el sistema gestor. **7 h.**

    Criterios: RA7.a, RA7.b, RA7.c, RA7.d.

## 1. ¿Por qué NoSQL?

Los SGBD relacionales garantizan ACID y un esquema fuerte. NoSQL aparece para escenarios de:

- Grandes volúmenes de datos.
- Escrituras muy rápidas.
- Esquemas variables.
- Datos distribuidos geográficamente.
- Consultas por clave o documentos completos.

NoSQL no significa «sin SQL»: significa «no solo relacional». Muchos sistemas ofrecen SQL o lenguajes similares.

## 2. Teorema CAP

Ante una **partición de red** solo puedes garantizar dos de estas tres propiedades:

| Propiedad | Significado |
|---|---|
| Consistencia (C) | Todos los nodos ven el mismo dato |
| Disponibilidad (A) | Toda petición recibe respuesta |
| Tolerancia a particiones (P) | El sistema sigue funcionando si se separa la red |

En la práctica, P es obligatoria en sistemas distribuidos, así que se elige entre **CP** (consistencia) y **AP** (disponibilidad). Los sistemas relacionales distribuidos suelen ser CP; muchos NoSQL priorizan AP con **consistencia eventual**.

## 3. BASE

| Propiedad | Significado |
|---|---|
| Basically Available | El sistema responde aunque algún nodo falle |
| Soft state | El estado puede cambiar sin entrada externa |
| Eventually consistent | Las réplicas convergen con el tiempo |

Frente a ACID, BASE relaja la consistencia inmediata para ganar disponibilidad y escalabilidad.

## 4. Tipos de bases NoSQL

| Tipo | Estructura | Ejemplo | Uso InverBank |
|---|---|---|---|
| Clave-valor | `clave → valor` | Redis, DynamoDB | Sesiones, caché, carritos |
| Documental | Documentos JSON/BSON | MongoDB, CouchDB | Catálogo, perfiles, noticias |
| Columnar | Familias de columnas | Cassandra, HBase | Series temporales, analítica |
| Grafos | Nodos y aristas | Neo4j | Fraude, recomendaciones |
| Vectorial | Embeddings | Pinecone, pgvector | Búsqueda semántica, RAG |

### Clave-valor

```text
sesion:abc123 → {usuario: 1, expira: 2025-04-01T10:00:00Z}
```

Ventajas: latencia muy baja. Limitaciones: consultas complejas y relaciones.

### Documental

```json
{
  "_id": "prod-1",
  "nombre": "Indexa RV Global",
  "tipo": "fondo_indexado",
  "riesgo": 5,
  "atributos": {
    "benchmark": "MSCI World",
    "gestion": "indexada"
  }
}
```

Ventajas: esquema flexible y documentos anidados. Limitaciones: duplicación y consistencia entre documentos.

### Columnar

Ideal para grandes volúmenes y consultas analíticas: se leen columnas completas, no filas.

### Grafos

Modela relaciones complejas: cliente → producto → gestora → oficina, o redes de fraude.

## 5. Bases distribuidas y fragmentación

| Técnica | Descripción |
|---|---|
| Replicación | Copia completa en varios nodos |
| Sharding | Reparte datos por clave |
| Fragmentación horizontal | Filas por rango o hash |
| Fragmentación vertical | Columnas por grupo |
| Consistencia eventual | Las réplicas convergen |

InverBank podría shardear operaciones por `id_cliente`, replicar el catálogo para lectura y mantener las posiciones en el nodo principal.

## 6. Big Data

Las 5 V:

- **Volumen**: terabytes o petabytes.
- **Velocidad**: datos en tiempo real.
- **Variedad**: estructurados, semiestructurados y no estructurados.
- **Veracidad**: calidad y fiabilidad.
- **Valor**: utilidad para decidir.

Pipeline:

```text
Fuentes → Ingesta → Almacenamiento (data lake) → Transformación (ETL/ELT) → Análisis → Visualización
```

Tecnologías: Hadoop, Spark, Kafka, Airflow, dbt, Snowflake, BigQuery, Power BI.

## 7. Inteligencia de negocio

| Nivel | Pregunta | Herramienta |
|---|---|---|
| Operacional | ¿Qué ha pasado? | SQL, ERP |
| Reporting | ¿Cuánto? | Power BI, Tableau |
| Análisis | ¿Por qué? | Python, R, SQL |
| Predicción | ¿Qué pasará? | Machine Learning |
| Prescripción | ¿Qué hacer? | Optimización, IA |

## 8. Criterios de elección

- ¿Necesitas transacciones ACID? → relacional.
- ¿Esquema variable y documentos? → documental.
- ¿Latencia mínima clave-valor? → clave-valor.
- ¿Relaciones complejas? → grafos.
- ¿Analítica de columnas? → columnar.
- ¿Búsqueda semántica? → vectorial.
- ¿Equipo y ecosistema? → soporte, comunidad, coste.

## Actividades

### Práctica guiada · Clasificar escenarios

Elige el modelo para cada caso y justifica:

1. Sesiones de la app móvil de InverBank.
2. Catálogo de productos con atributos distintos por tipo.
3. Detección de redes de fraude entre clientes y cuentas.
4. Histórico de cotizaciones de 10 años.
5. Noticias y análisis de mercado.
6. Búsqueda de documentos por significado.

??? success "Orientación"
    1 clave-valor; 2 documental; 3 grafos; 4 columnar o series temporales; 5 documental; 6 vectorial. Justifica por latencia, estructura, relaciones y tipo de consulta.

### Reto · Poliglot persistence

Diseña una arquitectura para InverBank que combine PostgreSQL, MongoDB y Redis. Indica qué datos guarda cada sistema, cómo se sincronizan y qué riesgo de inconsistencia existe.

## Autoevaluación

<div class="quiz">
<script type="application/json">
{
  "title": "UT13 · NoSQL",
  "questions": [
    {"q": "¿Qué prioriza un sistema AP?", "options": ["Disponibilidad y tolerancia a particiones", "Consistencia y disponibilidad", "Solo consistencia", "Solo latencia"], "answer": 0, "explain": "AP prioriza disponibilidad."},
    {"q": "¿Qué significa BASE?", "options": ["Disponibilidad básica y consistencia eventual", "Atomicidad y durabilidad", "Bloqueo y aislamiento", "Búsqueda y análisis"], "answer": 0, "explain": "BASE relaja ACID."},
    {"q": "¿Qué modelo usa MongoDB?", "options": ["Documental", "Clave-valor", "Grafos", "Columnar"], "answer": 0, "explain": "MongoDB guarda documentos BSON."},
    {"q": "¿Qué modelo encaja para relaciones complejas de fraude?", "options": ["Grafos", "Documental", "Clave-valor", "Columnar"], "answer": 0, "explain": "Los grafos modelan relaciones."},
    {"q": "¿Qué técnica reparte datos por clave?", "options": ["Sharding", "Replicación", "Normalización", "Indexación"], "answer": 0, "explain": "Sharding particiona los datos."},
    {"q": "¿Qué es un data lake?", "options": ["Almacén de datos brutos", "Una tabla relacional", "Un índice", "Un trigger"], "answer": 0, "explain": "El data lake guarda datos sin modelar."}
  ]
}
</script>
</div>

## Resumen

- NoSQL agrupa modelos no relacionales para escalabilidad y flexibilidad.
- CAP obliga a elegir entre consistencia y disponibilidad ante particiones.
- BASE relaja la consistencia inmediata.
- Los tipos principales son clave-valor, documental, columnar, grafos y vectorial.
- Big Data y BI convierten grandes volúmenes en información útil.
- La elección depende de transacciones, estructura, consultas y ecosistema.
