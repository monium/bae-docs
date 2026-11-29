---
icon: lucide/leaf
---

# UT14 · MongoDB

!!! abstract "Propuesta didáctica"
    **RA7** · Gestiona la información almacenada en bases de datos no relacionales. **7 h.**

    Criterios: RA7.c, RA7.d, RA7.e.

## 1. MongoDB y BSON

MongoDB es una base de datos **documental**: guarda documentos BSON (JSON binario) en **colecciones**. No hay tablas ni filas; hay documentos con campos flexibles.

```json
{
  "_id": ObjectId("65f1a2b3c4d5e6f7a8b9c0d1"),
  "nombre": "Ana García",
  "perfil_riesgo": "moderado",
  "productos": ["Indexa RV Global", "Oro físico"],
  "direccion": { "ciudad": "Santa Cruz", "pais": "España" }
}
```

Cada documento tiene `_id` único. Los documentos de una colección no tienen por qué compartir el mismo esquema.

## 2. Puesta en marcha

=== "Local"

    ```bash
    docker run -d --name mongo -p 27017:27017 mongo:7
    mongosh mongodb://localhost:27017
    ```

=== "Atlas"

    1. Crea un clúster gratuito en [MongoDB Atlas](https://www.mongodb.com/atlas).
    2. Crea un usuario y permite tu IP.
    3. Copia la cadena de conexión y ejecuta `mongosh "mongodb+srv://..."`.

## 3. Base de datos y colecciones

Puedes cargar los datos de ejemplo del caso InverBank con:

```bash
mongosh mongodb://localhost:27017/inverbank_nosql docs/assets/db/inverbank-mongodb.js
```

```javascript
use inverbank_nosql

db.createCollection("productos")
db.createCollection("clientes")
db.createCollection("noticias")
db.createCollection("cotizaciones")
```

`use` crea la base de datos al insertar el primer documento.

## 4. CRUD

### Insertar

```javascript
db.productos.insertOne({
  nombre: "Indexa RV Global",
  tipo: "fondo_indexado",
  riesgo: 5,
  gestora: "Indexa Capital",
  atributos: { benchmark: "MSCI World", gestion: "indexada" },
  etiquetas: ["global", "renta variable", "indexado"]
})

db.productos.insertMany([
  { nombre: "Bitcoin", tipo: "cripto", riesgo: 7, atributos: { red: "Bitcoin" } },
  { nombre: "Oro físico", tipo: "metal", riesgo: 4, atributos: { metal: "oro" } }
])
```

### Consultar

```javascript
db.productos.find({ tipo: "cripto" })
db.productos.find({ riesgo: { $gte: 5 } }, { nombre: 1, riesgo: 1, _id: 0 })
db.productos.find({ "atributos.metal": "oro" })
db.productos.find({ etiquetas: "global" })
db.productos.find({ $or: [{ tipo: "etf" }, { tipo: "fondo_indexado" }] })
db.productos.find().sort({ riesgo: -1 }).limit(3)
```

| Operador | Uso |
|---|---|
| `$eq`, `$ne` | Igualdad / desigualdad |
| `$gt`, `$gte`, `$lt`, `$lte` | Comparación |
| `$in`, `$nin` | Lista |
| `$exists` | Campo presente |
| `$and`, `$or`, `$not` | Lógica |
| `$regex` | Expresión regular |

### Actualizar

```javascript
db.productos.updateOne(
  { nombre: "Indexa RV Global" },
  { $set: { riesgo: 6 }, $push: { etiquetas: "actualizado" } }
)

db.productos.updateMany(
  { tipo: "cripto" },
  { $inc: { riesgo: 1 } }
)
```

### Borrar

```javascript
db.productos.deleteOne({ nombre: "Bitcoin" })
db.productos.deleteMany({ tipo: "cripto" })
```

## 5. Arrays y documentos anidados

```javascript
db.clientes.insertOne({
  nombre: "Ana García",
  perfil: "moderado",
  favoritos: [
    { producto: "Indexa RV Global", desde: "2024-01-10" },
    { producto: "Oro físico", desde: "2024-06-01" }
  ]
})

db.clientes.find({ "favoritos.producto": "Oro físico" })
db.clientes.updateOne(
  { nombre: "Ana García" },
  { $pull: { favoritos: { producto: "Oro físico" } } }
)
```

## 6. Aggregation pipeline

```javascript
db.productos.aggregate([
  { $match: { riesgo: { $gte: 4 } } },
  { $group: { _id: "$tipo", total: { $sum: 1 }, riesgoMedio: { $avg: "$riesgo" } } },
  { $sort: { total: -1 } }
])
```

```javascript
db.cotizaciones.aggregate([
  { $match: { id_producto: 1 } },
  { $sort: { fecha: 1 } },
  { $group: {
      _id: "$id_producto",
      primera: { $first: "$precio" },
      ultima: { $last: "$precio" },
      maximo: { $max: "$precio" },
      minimo: { $min: "$precio" }
  } }
])
```

Etapas: `$match`, `$project`, `$group`, `$sort`, `$limit`, `$lookup`, `$unwind`, `$set`, `$out`.

## 7. Índices

```javascript
db.productos.createIndex({ tipo: 1 })
db.productos.createIndex({ riesgo: -1 })
db.productos.createIndex({ nombre: "text" })
db.productos.createIndex({ tipo: 1, riesgo: -1 })

db.productos.find({ tipo: "etf" }).explain("executionStats")
```

Un índice mejora las lecturas y ralentiza las escrituras. Revisa `executionStats` para comprobar si se usa.

## 8. Modelado documental

| Decisión | Cuándo |
|---|---|
| Embebir | Datos que se leen juntos y cambian juntos |
| Referenciar | Datos compartidos, grandes o con vida propia |
| Duplicar | Lecturas muy frecuentes y datos estables |

En InverBank, el catálogo puede embeber atributos variables por tipo de producto; las operaciones y posiciones se referencian por `id_cliente` y `id_producto`.

## Actividades

### Práctica guiada · Catálogo y reseñas

1. Crea `inverbank_nosql`.
2. Inserta 5 productos con atributos distintos.
3. Consulta los de riesgo ≥ 5 mostrando solo nombre y riesgo.
4. Añade una reseña a un producto.
5. Calcula el número de productos por tipo.
6. Crea un índice por tipo y revisa el plan.
7. Modela una colección `noticias` con título, fecha, etiquetas y resumen.

??? success "Orientación"
    Usa `insertMany`, `find` con proyección, `$push`, `$group`, `createIndex` y `explain("executionStats")`. Para reseñas, embebe un array `resenas` dentro del documento del producto si se leen siempre con él.

### Reto · Del relacional al documental

Transforma la tabla `productos` de SQLite en una colección MongoDB. Decide qué atributos embeber, qué referenciar y qué duplicar. Justifica el modelo y escribe tres consultas que serían más naturales en MongoDB que en SQL.

## Autoevaluación

<div class="quiz">
<script type="application/json">
{
  "title": "UT14 · MongoDB",
  "questions": [
    {"q": "¿Qué es un documento en MongoDB?", "options": ["Un objeto BSON con campos", "Una fila de tabla", "Un índice", "Una colección"], "answer": 0, "explain": "MongoDB guarda documentos BSON."},
    {"q": "¿Qué campo es único en todo documento?", "options": ["_id", "id", "nombre", "clave"], "answer": 0, "explain": "_id identifica el documento."},
    {"q": "¿Qué operador filtra por rango?", "options": ["$gte", "$set", "$push", "$lookup"], "answer": 0, "explain": "$gte compara mayor o igual."},
    {"q": "¿Qué etapa agrupa en aggregation?", "options": ["$group", "$match", "$sort", "$project"], "answer": 0, "explain": "$group agrupa documentos."},
    {"q": "¿Qué crea un índice?", "options": ["createIndex", "insertOne", "find", "updateOne"], "answer": 0, "explain": "createIndex define un índice."},
    {"q": "¿Cuándo conviene embeber datos?", "options": ["Cuando se leen y cambian juntos", "Cuando son compartidos y grandes", "Siempre", "Nunca"], "answer": 0, "explain": "Embeber reduce lecturas y mantiene cohesión."}
  ]
}
</script>
</div>

## Resumen

- MongoDB es documental y usa BSON.
- Las colecciones no exigen un esquema fijo.
- CRUD se hace con `insertOne/Many`, `find`, `updateOne/Many` y `deleteOne/Many`.
- Aggregation pipeline permite transformar y agrupar.
- Los índices mejoran las consultas; revisa `explain`.
- El modelado documental decide entre embeber, referenciar y duplicar.
